import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "mixed-problems-2" };
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

const questions: Question[] = [
  {
    ...base,
    id: "go-mixed-problems-2-visit-order",
    prompt: fill,
    explanation: {
      id: "Ini breadth-first search. `head` menunjuk node yang sedang diproses, dan tetangga baru ditambahkan di belakang `queue` sesuai urutan daftarnya. Node 3 ditemukan dari node 2, jadi tidak dimasukkan lagi dari node 1. Di Go, queue biasanya berupa slice: `append` menambah di belakang.",
      en: "This is a breadth-first search. `head` points at the node being processed, and new neighbors join the back of `queue` in list order. Node 3 is found from node 2, so node 1 does not add it again. In Go, a queue is usually a slice: `append` adds at the back.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{2, 1}, {3}, {4, 3}, {}, {}}
	queue := []int{0}
	seen := map[int]bool{0: true}
	for head := 0; head < len(queue); head++ {
		for _, neighbor := range graph[queue[head]] {
			if !seen[neighbor] {
				seen[neighbor] = true
				queue = append(queue, neighbor)
			}
		}
	}
	fmt.Println(queue)
}`,
      checkpoints: [
        { line: 13, visit: 2, variables: ["head", "queue"] },
        { line: 13, visit: 3, variables: ["head", "queue"] },
        { line: 13, visit: 4, variables: ["head", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "go-mixed-problems-2-remembered",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Ini rekursi dengan memoization. `fmt.Println` di dalam function hanya berjalan saat sebuah nilai dihitung pertama kali, dan selesainya dari yang terkecil: 2, 3, 4, 5, lalu 6. `ways(5)` di akhir memakai nilai tersimpan tanpa `fmt.Println` tambahan.",
      en: "This is recursion with memoization. The `fmt.Println` inside the function runs only when a value is computed for the first time, and they finish from the smallest up: 2, 3, 4, 5, then 6. The final `ways(5)` uses the stored value without printing again.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

var memo = map[int]int{}

func ways(n int) int {
	if n <= 1 {
		return 2
	}
	if value, ok := memo[n]; ok {
		return value
	}
	result := ways(n-1) + ways(n-2)
	memo[n] = result
	fmt.Println(n, result)
	return result
}

func main() {
	fmt.Println(ways(6))
	fmt.Println(ways(5))
}`,
    },
  },
  {
    ...base,
    id: "go-mixed-problems-2-cheapest-walk",
    prompt: {
      id: "grid punya 1 sampai 30 baris dan 1 sampai 30 kolom, semua baris sama panjang, dan setiap angka dari -1000 sampai 1000. Kamu mulai di kiri atas dan hanya boleh bergerak ke kanan atau ke bawah sampai kanan bawah. Tulis cheapestWalk(grid) yang mengembalikan jumlah terkecil dari semua sel yang dilewati, termasuk sel awal dan akhir. Mencoba semua jalur akan melewati batas operasi pada grid besar.",
      en: "grid has 1 to 30 rows and 1 to 30 columns, all rows have the same length, and every number is from -1000 to 1000. You start at the top left and may only move right or down until the bottom right. Write cheapestWalk(grid), which returns the smallest sum of all cells passed, including the first and last one. Trying every path will exceed the operation limit on a large grid.",
    },
    starter: `func cheapestWalk(grid [][]int) int {
	return grid[0][0]
}`,
    solution: `func cheapestWalk(grid [][]int) int {
	best := make([]int, len(grid[0]))
	for r := range grid {
		for c := range grid[r] {
			if r == 0 && c == 0 {
				best[c] = grid[r][c]
			} else if r == 0 {
				best[c] = best[c-1] + grid[r][c]
			} else if c == 0 {
				best[c] += grid[r][c]
			} else {
				best[c] = min(best[c], best[c-1]) + grid[r][c]
			}
		}
	}
	return best[len(best)-1]
}`,
    explanation: {
      id: "Ini dynamic programming pada tabel. Biaya terbaik sebuah sel adalah nilainya ditambah yang lebih kecil antara biaya dari atas dan dari kiri. Selalu memilih tetangga termurah berikutnya tidak menjamin jalur termurah.",
      en: "This is dynamic programming on a table. The best cost of a cell is its value plus the smaller of the cost from above and from the left. Always stepping to the cheapest next neighbor does not guarantee the cheapest path.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestWalk([][]int{{1, 3}, {2, 1}})", expected: "4" },
        { call: "cheapestWalk([][]int{{5}})", expected: "5" },
        { call: "cheapestWalk([][]int{{1, 2, 100}, {3, 100, 100}, {1, 1, 1}})", expected: "7", hidden: true },
        { call: "[]int{cheapestWalk([][]int{{1, 2, 3}}), cheapestWalk([][]int{{1}, {2}, {3}})}", expected: "[]int{6, 6}", hidden: true },
        { call: "cheapestWalk([][]int{{0, -4}, {2, 1}})", expected: "-3", hidden: true },
        { call: "cheapestWalk(func() [][]int { g := make([][]int, 30); for r := range g { g[r] = make([]int, 30); for c := range g[r] { g[r][c] = 1 } }; return g }())", expected: "59", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-mixed-problems-2-deepest",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `package main

import "fmt"

type Node struct {
	left, right *Node
}

func measure(node *Node) int {
	if node == nil {
		return 0
	}
	return 1 + max(measure(node.left), measure(node.right))
}

func main() {
	leaf := &Node{}
	a := &Node{right: leaf}
	b := &Node{left: a}
	c := &Node{right: b}
	d := &Node{left: c}
	root := &Node{leaf, d}
	fmt.Println(measure(root))
}`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "5", en: "5" },
          { id: "7", en: "7" },
          { id: "6", en: "6" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "Function ini menghitung tinggi tree dalam jumlah node dengan DFS rekursif. Jalur terpanjang adalah root, d, c, b, a, leaf, yaitu 6 node. Jawaban 5 menghitung edge, bukan node.",
      en: "The function computes the height of the tree in nodes with a recursive DFS. The longest path is root, d, c, b, a, leaf, which is 6 nodes. The answer 5 counts edges, not nodes.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "go-mixed-problems-2-talks",
    prompt: fill,
    explanation: {
      id: "Ini greedy untuk interval: urutkan menurut waktu selesai, lalu ambil yang mulainya tidak lebih awal dari `end`. Interval {6, 9} mulai tepat saat {3, 6} selesai, jadi diterima karena syaratnya `>=`.",
      en: "This is greedy interval scheduling: sort by finishing time, then take each one that does not start before `end`. The interval {6, 9} starts exactly when {3, 6} ends, so it is accepted because the test is `>=`.",
    },
    task: {
      type: "trace",
      code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	talks := [][]int{{6, 9}, {3, 6}, {5, 7}, {9, 12}, {8, 10}}
	sort.Slice(talks, func(i, j int) bool {
		return talks[i][1] < talks[j][1]
	})
	end := 0
	count := 0
	for _, talk := range talks {
		if talk[0] >= end {
			count++
			end = talk[1]
		}
	}
	fmt.Println(count)
}`,
      checkpoints: [
        { line: 18, visit: 1, variables: ["count", "end"] },
        { line: 18, visit: 2, variables: ["count", "end"] },
        { line: 18, visit: 3, variables: ["count", "end"] },
      ],
    },
  },
  {
    ...base,
    id: "go-mixed-problems-2-islands",
    prompt: {
      id: "Ada n kota bernomor 0 sampai n - 1 (0 <= n <= 200). Setiap pasangan {a, b} di roads adalah jalan dua arah, dan ada paling banyak 1000 jalan. Jalan bisa berulang. Tulis countRegions(n, roads) yang mengembalikan banyaknya wilayah, yaitu kelompok kota yang saling terhubung langsung atau lewat kota lain.",
      en: "There are n cities numbered 0 to n - 1 (0 <= n <= 200). Each pair {a, b} in roads is a two-way road, and there are at most 1000 roads. A road may be listed more than once. Write countRegions(n, roads), which returns the number of regions, meaning groups of cities connected directly or through other cities.",
    },
    starter: `func countRegions(n int, roads [][]int) int {
	return n - len(roads)
}`,
    solution: `func countRegions(n int, roads [][]int) int {
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	regions := n
	for _, road := range roads {
		rootA := find(parent, road[0])
		rootB := find(parent, road[1])
		if rootA != rootB {
			parent[rootA] = rootB
			regions--
		}
	}
	return regions
}

func find(parent []int, x int) int {
	for parent[x] != x {
		parent[x] = parent[parent[x]]
		x = parent[x]
	}
	return x
}`,
    explanation: {
      id: "Ini menghitung connected component, bisa dengan union find atau DFS. Jumlah wilayah berkurang hanya saat sebuah jalan menyatukan dua kelompok berbeda. Karena itu `n - len(roads)` salah saat ada siklus atau jalan berulang.",
      en: "This counts connected components, with union find or DFS. The number of regions drops only when a road joins two different groups. That is why `n - len(roads)` is wrong with cycles or repeated roads.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countRegions(4, [][]int{{0, 1}, {2, 3}})", expected: "2" },
        { call: "countRegions(3, [][]int{})", expected: "3" },
        { call: "countRegions(3, [][]int{{0, 1}, {1, 2}, {2, 0}})", expected: "1", hidden: true },
        { call: "[]int{countRegions(0, [][]int{}), countRegions(1, [][]int{})}", expected: "[]int{0, 1}", hidden: true },
        { call: "countRegions(4, [][]int{{1, 2}, {2, 1}, {1, 2}})", expected: "3", hidden: true },
        { call: "countRegions(5, [][]int{{0, 1}, {2, 3}, {1, 3}})", expected: "2", hidden: true },
      ],
    },
  },
];

export const mixedProblems2: LevelContent = {
  lesson: {
    level: "mixed-problems-2",
    sections: [
      {
        title: { id: "Lihat bentuknya dulu", en: "See the shape first" },
        body: {
          id: "Peta kereta, silsilah keluarga, dan daftar tugas yang saling menunggu terlihat berbeda. Di baliknya, semuanya titik yang dihubungkan garis.\n\nSoal campuran di level ini memakai tree, graph, dan pencarian nilai terbaik. Mulailah dengan bertanya: apa titiknya, apa hubungannya, apakah hubungan itu satu arah, dan apakah tiap garis punya biaya? Tree adalah graph terhubung tanpa siklus dengan satu jalur antara dua node.",
          en: "A train map, a family tree and a list of tasks that wait for each other look different. Underneath, they are all points joined by lines.\n\nThe mixed problems in this level use trees, graphs and searches for a best value. Start by asking: what are the points, what connects them, is the connection one-way, and does each line have a cost? A tree is a connected graph without cycles, with one path between two nodes.",
        },
      },
      {
        title: { id: "Menjelajah atau mengoptimalkan", en: "Explore or optimize" },
        body: {
          id: "Kalau pertanyaannya tentang keterhubungan, DFS, BFS, atau union find bisa dipakai. Kalau tentang langkah paling sedikit tanpa bobot, pakai BFS. Kalau garisnya punya biaya tidak negatif, pakai Dijkstra. Kalau tugas punya prasyarat, pikirkan topological sort.\n\nUntuk mencari nilai terbaik dari banyak pilihan, periksa apakah submasalahnya berulang. Kalau ya, simpan hasilnya dengan memoization atau isi tabel. Greedy hanya dipakai kalau ada alasan jelas bahwa pilihan lokalnya aman.",
          en: "When the question is about connectivity, DFS, BFS or union find will do. For the fewest steps without weights, use BFS. When the lines have non-negative costs, use Dijkstra. When tasks have prerequisites, think of a topological sort.\n\nTo find the best value among many choices, check whether subproblems repeat. If they do, store their results with memoization or fill a table. Use greedy only when there is a clear reason why the local choice is safe.",
        },
      },
      {
        title: { id: "Telusuri satu contoh", en: "Trace one example" },
        body: {
          id: "Soalnya: ada anak tangga dengan biaya masing-masing. Kamu boleh naik 1 atau 2 anak tangga. Cari biaya termurah untuk berdiri di anak tangga terakhir, mulai dari yang pertama.\n\n`best[i]` berarti biaya termurah sampai anak tangga `i`. Baris 8 dan 9 mengisi dua nilai awal, yaitu 6 dan 6 + 7 = 13. Baris 11 memilih yang lebih murah dari dua anak tangga sebelumnya. Untuk `i` = 2 hasilnya 6 + 3 = 9. Untuk `i` = 3 hasilnya 9 + 5 = 14. Program mencetak 14.",
          en: "The problem: each stair step has a cost. You may climb 1 or 2 steps. Find the cheapest cost to stand on the last step, starting on the first.\n\n`best[i]` means the cheapest cost to reach step `i`. Lines 8 and 9 fill the two starting values, 6 and 6 + 7 = 13. Line 11 picks the cheaper of the two earlier steps. For `i` = 2 the result is 6 + 3 = 9. For `i` = 3 the result is 9 + 5 = 14. The program prints 14.",
        },
        code: `package main

import "fmt"

func main() {
	cost := []int{6, 7, 3, 5}
	best := make([]int, len(cost))
	best[0] = cost[0]
	best[1] = cost[0] + cost[1]
	for i := 2; i < len(cost); i++ {
		best[i] = min(best[i-1], best[i-2]) + cost[i]
	}
	fmt.Println(best[len(cost)-1])
}`,
      },
      {
        title: { id: "Aturan kecil yang menentukan", en: "Small rules that decide" },
        body: {
          id: "Banyak jawaban salah berasal dari aturan yang tidak dibaca. Apakah tinggi tree dihitung dalam node atau edge? Apakah jalan dua arah? Apakah angka boleh negatif? Apakah graph bisa terpisah menjadi beberapa bagian?\n\nSebelum selesai, uji dengan input paling kecil, sebuah siklus, dan node yang tidak terhubung. Pada rekursi, pastikan base case tercapai.",
          en: "Many wrong answers come from a rule that was not read. Is tree height counted in nodes or edges? Are roads two-way? Can numbers be negative? Can the graph be split into several parts?\n\nBefore you finish, test the smallest input, a cycle and a node with no connections. In recursion, make sure the base case is reached.",
        },
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Tulis dulu bentuk datanya, lalu pertanyaannya: terhubung, terpendek, terurut, atau terbaik. Pilih cara yang sesuai, sebutkan biayanya, dan telusuri contoh kecil dengan tangan. Catat isi queue, stack, atau tabel setelah setiap langkah. Kalau catatanmu berbeda dari program, baris pertama yang berbeda biasanya menunjukkan salah pahammu.",
          en: "First write down the shape of the data, then the question: connected, shortest, ordered or best. Pick a matching method, state its cost and trace a small example by hand. Note the contents of the queue, stack or table after every step. When your notes differ from the program, the first differing line usually shows your misunderstanding.",
        },
      },
    ],
  },
  questions,
};

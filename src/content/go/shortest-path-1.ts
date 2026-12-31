import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "shortest-path-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

const questions: Question[] = [
  {
    ...base,
    id: "go-shortest-path-1-fewest-or-cheapest",
    prompt: {
      id: "Edge berarah dengan bobot: A -> B (15), A -> C (4), C -> D (3), D -> B (2). Jawab untuk perjalanan dari A ke B.",
      en: "Directed weighted edges: A -> B (15), A -> C (4), C -> D (3), D -> B (2). Answer for the trip from A to B.",
    },
    choices: [
      { prompt: { id: "Total bobot termurah", en: "Cheapest total weight" }, options: options("15", "11", "9", "7") },
      {
        prompt: { id: "Jumlah edge pada jalur yang ditemukan BFS biasa", en: "Edges on the path plain BFS finds" },
        options: options("1", "2", "3"),
      },
    ],
    explanation: {
      id: "Jalur A, C, D, B berbobot 4 + 3 + 2 = 9. BFS mengabaikan bobot dan memilih edge langsung karena hanya 1 edge, padahal bobotnya 15. Edge paling sedikit belum tentu paling murah.",
      en: "The path A, C, D, B weighs 4 + 3 + 2 = 9. BFS ignores weights and takes the direct edge because it is only 1 edge, although it weighs 15. Fewest edges is not the same as cheapest.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "go-shortest-path-1-relax",
    prompt: {
      id: "Edge {source, target, weight} berarah. Relaxation memperbarui jarak jika lewat source lebih murah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Edge {source, target, weight} is directed. Relaxation updates a distance when going through source is cheaper. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "`dist[2]` awalnya 11 lewat edge langsung, lalu turun menjadi 9 lewat node 1. Setelah itu `dist[3]` dihitung dari 9, bukan dari 11. Kesalahan umum adalah memakai jarak lama.",
      en: "`dist[2]` is first 11 through the direct edge, then drops to 9 through node 1. After that `dist[3]` is computed from 9, not from 11. A common mistake is to use the old distance.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	edges := [][]int{{0, 2, 11}, {0, 1, 4}, {1, 2, 5}, {2, 3, 3}}
	dist := []int{0, 100, 100, 100}
	for _, edge := range edges {
		cost := dist[edge[0]] + edge[2]
		if cost < dist[edge[1]] {
			dist[edge[1]] = cost
		}
		fmt.Println(edge[1], dist[edge[1]])
	}
}`,
      checkpoints: [
        { line: 13, visit: 1, variables: ["cost", "dist"] },
        { line: 13, visit: 3, variables: ["cost", "dist"] },
        { line: 13, visit: 4, variables: ["cost", "dist"] },
      ],
    },
  },
  {
    ...base,
    id: "go-shortest-path-1-distances",
    prompt: {
      id: "Ada n node bernomor 0 sampai n - 1, dengan 1 ≤ n ≤ 100. Ada paling banyak 500 edge {source, target, weight} yang berarah, dengan weight dari 0 sampai 1000. Lengkapi distances(n, edges, start) yang mengembalikan slice []int berisi total bobot termurah dari start ke setiap node, dengan -1 untuk node yang tidak bisa dicapai. Package `math` bisa dipakai tanpa import.",
      en: "There are n nodes numbered 0 to n - 1, with 1 ≤ n ≤ 100. There are at most 500 directed edges {source, target, weight}, with weight from 0 to 1000. Complete distances(n, edges, start), which returns an []int with the cheapest total weight from start to every node, using -1 for nodes that cannot be reached. The `math` package works without an import.",
    },
    starter: `func distances(n int, edges [][]int, start int) []int {
	return make([]int, n)
}`,
    solution: `func distances(n int, edges [][]int, start int) []int {
	dist := make([]int, n)
	done := make([]bool, n)
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dist[start] = 0
	for {
		node := -1
		for i := range n {
			if !done[i] && dist[i] != math.MaxInt && (node == -1 || dist[i] < dist[node]) {
				node = i
			}
		}
		if node == -1 {
			break
		}
		done[node] = true
		for _, edge := range edges {
			if edge[0] == node && dist[node]+edge[2] < dist[edge[1]] {
				dist[edge[1]] = dist[node] + edge[2]
			}
		}
	}
	for i := range dist {
		if dist[i] == math.MaxInt {
			dist[i] = -1
		}
	}
	return dist
}`,
    explanation: {
      id: "Dijkstra berulang kali mengambil node belum selesai dengan jarak terkecil, lalu me-relax edge keluarnya. Karena bobot tidak negatif, jarak node yang diambil sudah final. Untuk 100 node, memindai semua node sudah cukup cepat, jadi heap tidak wajib. Hanya node dengan jarak nyata yang diambil, sehingga `dist[node] + edge[2]` tidak overflow. Ubah `math.MaxInt` menjadi -1 hanya di akhir.",
      en: "Dijkstra repeatedly takes the unfinished node with the smallest distance and relaxes its outgoing edges. Since no weight is negative, the distance of the taken node is final. For 100 nodes, scanning all of them is fast enough, so a heap is not required. Only nodes with a real distance are taken, so `dist[node] + edge[2]` does not overflow. Turn `math.MaxInt` into -1 only at the end.",
    },
    task: {
      type: "code",
      tests: [
        { call: "distances(3, [][]int{{0, 1, 7}, {0, 2, 1}, {2, 1, 4}}, 0)", expected: "[]int{0, 5, 1}" },
        { call: "distances(3, [][]int{{0, 1, 5}}, 0)", expected: "[]int{0, 5, -1}" },
        { call: "distances(1, [][]int{}, 0)", expected: "[]int{0}", hidden: true },
        { call: "distances(3, [][]int{{0, 1, 2}, {2, 1, 3}}, 2)", expected: "[]int{-1, 3, 0}", hidden: true },
        { call: "distances(3, [][]int{{0, 1, 0}, {1, 2, 0}, {0, 2, 8}, {0, 1, 6}}, 0)", expected: "[]int{0, 0, 0}", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-shortest-path-1-order",
    prompt: {
      id: "Program ini menjalankan Dijkstra pada graph berarah. graph[v] berisi pasangan {tetangga, bobot}. Tulis semua output program, satu baris per fmt.Println().",
      en: "This program runs Dijkstra on a directed graph. graph[v] holds pairs of {neighbor, weight}. Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "`heap.Pop` selalu mengeluarkan jarak terkecil: node 0, lalu 2 (jarak 3), lalu 1 (jarak 7), lalu 3 (jarak 8). Entry lama untuk node 1 (jarak 9) dan node 3 (jarak 14) masih ada di queue, tetapi dilewati oleh `continue` karena jaraknya sudah usang.",
      en: "`heap.Pop` always gives back the smallest distance: node 0, then 2 (distance 3), then 1 (distance 7), then 3 (distance 8). The old entries for node 1 (distance 9) and node 3 (distance 14) are still in the queue, but `continue` skips them because their distance is out of date.",
    },
    task: {
      type: "output",
      code: `package main

import (
	"container/heap"
	"fmt"
)

type Entry struct {
	dist, node int
}

type Queue []Entry

func (q Queue) Len() int           { return len(q) }
func (q Queue) Less(i, j int) bool { return q[i].dist < q[j].dist }
func (q Queue) Swap(i, j int)      { q[i], q[j] = q[j], q[i] }
func (q *Queue) Push(x any)        { *q = append(*q, x.(Entry)) }

func (q *Queue) Pop() any {
	old := *q
	last := old[len(old)-1]
	*q = old[:len(old)-1]
	return last
}

func main() {
	graph := [][][2]int{{{1, 9}, {2, 3}}, {{3, 1}}, {{1, 4}, {3, 11}}, {}}
	dist := []int{0, 100, 100, 100}
	queue := &Queue{{0, 0}}
	for queue.Len() > 0 {
		entry := heap.Pop(queue).(Entry)
		if entry.dist > dist[entry.node] {
			continue
		}
		fmt.Println(entry.node, entry.dist)
		for _, edge := range graph[entry.node] {
			next, total := edge[0], entry.dist+edge[1]
			if total < dist[next] {
				dist[next] = total
				heap.Push(queue, Entry{total, next})
			}
		}
	}
}`,
    },
  },
  {
    ...base,
    id: "go-shortest-path-1-negative",
    prompt: {
      id: "Edge berarah: A -> B (4), A -> C (7), C -> B (-6). Versi Dijkstra ini tidak pernah mengubah jarak node yang sudah selesai. Berapa jarak B yang ia laporkan, dan berapa yang benar?",
      en: "Directed edges: A -> B (4), A -> C (7), C -> B (-6). This version of Dijkstra never changes the distance of a finished node. What distance does it report for B, and what is the correct one?",
    },
    choices: [
      { prompt: { id: "Dilaporkan", en: "Reported" }, options: options("1", "4", "7") },
      { prompt: { id: "Benar", en: "Correct" }, options: options("1", "4", "-6") },
    ],
    explanation: {
      id: "B selesai lebih dulu dengan jarak 4 karena lebih kecil daripada 7. Padahal A, C, B berbobot 7 - 6 = 1. Bobot negatif mematahkan anggapan bahwa jalur hanya bisa makin mahal.",
      en: "B is finished first with distance 4 because it is smaller than 7. But A, C, B weighs 7 - 6 = 1. A negative weight breaks the assumption that a path can only get more expensive.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "go-shortest-path-1-path",
    prompt: {
      id: "Node bernomor 0 sampai n - 1, dengan 1 ≤ n ≤ 100. Ada paling banyak 500 edge {source, target, weight} yang berarah, dengan weight dari 1 sampai 1000, dan setiap input punya paling banyak satu jalur termurah dari start ke goal. Lengkapi cheapestPath(n, edges, start, goal) yang mengembalikan []int berisi node-node jalur itu berurutan dari start sampai goal. Jika goal tidak bisa dicapai, kembalikan slice kosong. Jika start sama dengan goal, kembalikan slice berisi start saja. Package `math` dan `slices` bisa dipakai tanpa import.",
      en: "Nodes are numbered 0 to n - 1, with 1 ≤ n ≤ 100. There are at most 500 directed edges {source, target, weight}, with weight from 1 to 1000, and every input has at most one cheapest path from start to goal. Complete cheapestPath(n, edges, start, goal), which returns an []int with the nodes of that path in order from start to goal. If goal cannot be reached, return an empty slice. If start equals goal, return a slice holding only start. The `math` and `slices` packages work without an import.",
    },
    starter: `func cheapestPath(n int, edges [][]int, start, goal int) []int {
	return []int{}
}`,
    solution: `func cheapestPath(n int, edges [][]int, start, goal int) []int {
	prev := make([]int, n)
	for i := range prev {
		prev[i] = -1
	}
	dist := make([]int, n)
	done := make([]bool, n)
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dist[start] = 0
	for {
		node := -1
		for i := range n {
			if !done[i] && dist[i] != math.MaxInt && (node == -1 || dist[i] < dist[node]) {
				node = i
			}
		}
		if node == -1 {
			break
		}
		done[node] = true
		for _, edge := range edges {
			if edge[0] == node && dist[node]+edge[2] < dist[edge[1]] {
				dist[edge[1]] = dist[node] + edge[2]
				prev[edge[1]] = node
			}
		}
	}
	path := []int{}
	if dist[goal] == math.MaxInt {
		return path
	}
	for v := goal; v != -1; v = prev[v] {
		path = append(path, v)
	}
	slices.Reverse(path)
	return path
}`,
    explanation: {
      id: "Setiap kali jarak sebuah node membaik, catat node sebelumnya di `prev`. Di akhir, telusuri catatan itu mundur dari goal, tambahkan tiap node dengan `append`, lalu balik dengan `slices.Reverse`. Sentinel untuk \"tidak ada\" adalah -1, karena 0 adalah node yang sah.",
      en: "Every time the distance of a node improves, record the node before it in `prev`. At the end, follow those records back from goal, add each node with `append`, then reverse with `slices.Reverse`. The sentinel for \"none\" is -1, because 0 is a real node.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestPath(4, [][]int{{0, 3, 9}, {0, 1, 4}, {1, 3, 2}}, 0, 3)", expected: "[]int{0, 1, 3}" },
        { call: "cheapestPath(3, [][]int{{0, 1, 1}}, 0, 2)", expected: "[]int{}" },
        { call: "cheapestPath(1, [][]int{}, 0, 0)", expected: "[]int{0}", hidden: true },
        { call: "cheapestPath(3, [][]int{{0, 1, 1}, {1, 2, 1}}, 2, 0)", expected: "[]int{}", hidden: true },
        { call: "cheapestPath(5, [][]int{{4, 0, 10}, {4, 2, 1}, {2, 3, 1}, {3, 0, 1}, {0, 1, 1}}, 4, 1)", expected: "[]int{4, 2, 3, 0, 1}", hidden: true },
      ],
    },
  },
];

export const shortestPath1: LevelContent = {
  lesson: {
    level: "shortest-path-1",
    sections: [
      {
        title: { id: "Termurah, bukan tersedikit", en: "Cheapest, not fewest" },
        body: {
          id: "Di peta, jalan lurus yang macet 30 menit kalah dari dua jalan lancar yang totalnya 10 menit. Jumlah jalan bukan ukurannya, melainkan total waktunya.\n\nDi weighted graph, setiap edge punya bobot: jarak, waktu, atau biaya. Panjang jalur adalah jumlah bobotnya. BFS menemukan jalur dengan edge paling sedikit, jadi hasilnya bisa salah di sini.\n\nDijkstra mencari jarak termurah dari satu node awal ke semua node, asalkan tidak ada bobot negatif.",
          en: "On a map, a straight road jammed for 30 minutes loses to two free roads that take 10 minutes in total. The number of roads is not the measure. The total time is.\n\nIn a weighted graph every edge has a weight: distance, time, or cost. The length of a path is the sum of its weights. BFS finds the path with the fewest edges, so it can be wrong here.\n\nDijkstra finds the cheapest distance from one start node to every node, as long as no weight is negative.",
        },
      },
      {
        title: { id: "Relax dan ambil yang terdekat", en: "Relax and take the nearest" },
        body: {
          id: "Simpan `dist` untuk setiap node: 0 untuk awal, `math.MaxInt` untuk lainnya. Simpan juga priority queue berisi struct `Entry` dengan field `dist` dan `node`. Go menyediakan `container/heap`: kamu menulis lima method, yaitu `Len`, `Less`, `Swap`, `Push`, dan `Pop`. Setelah itu `heap.Push` menambah entry, dan `heap.Pop` mengeluarkan entry dengan jarak terkecil. Method `Pop` milikmu hanya mengambil elemen terakhir, karena `heap.Pop` sudah memindahkan yang terkecil ke sana.\n\nLalu relax setiap edge keluarnya: kalau jarak node ditambah bobot lebih kecil daripada jarak tetangga, ganti dan `heap.Push` entry barunya.\n\nMengapa jarak node yang keluar pertama kali sudah final? Jalur lain ke node itu harus lewat node yang jaraknya tidak lebih kecil, lalu menambah bobot yang tidak negatif. Jadi tidak mungkin lebih murah.",
          en: "Keep a `dist` for every node: 0 for the start, `math.MaxInt` for the rest. Also keep a priority queue of `Entry` structs with the fields `dist` and `node`. Go has `container/heap`: you write five methods, `Len`, `Less`, `Swap`, `Push` and `Pop`. Then `heap.Push` adds an entry, and `heap.Pop` returns the entry with the smallest distance. Your `Pop` method only removes the last element, because `heap.Pop` has already moved the smallest one there.\n\nThen relax each outgoing edge: if the node's distance plus the weight is smaller than the neighbor's distance, replace it and `heap.Push` the new entry.\n\nWhy is the distance final the first time a node comes out? Any other path to that node has to pass through a node that is not closer, and then adds weights that are not negative. So it cannot be cheaper.",
        },
      },
      {
        title: { id: "Jejak satu program", en: "Tracing one program" },
        body: {
          id: "Graph-nya: 0 ke 1 berbobot 8, 0 ke 2 berbobot 2, dan 2 ke 1 berbobot 3.\n\n`heap.Pop` pertama mengambil node 0, sehingga `dist` menjadi 0, 8, 2. Yang kedua mengambil node 2 karena 2 paling kecil, lalu node 1 membaik menjadi 5. Yang ketiga mengambil node 1. Yang terakhir adalah entry lama {8, 1}, yang dilewati. Outputnya `[0 5 2]`.",
          en: "The graph: 0 to 1 weighs 8, 0 to 2 weighs 2, and 2 to 1 weighs 3.\n\nThe first `heap.Pop` takes node 0, so `dist` becomes 0, 8, 2. The second takes node 2 because 2 is the smallest, and node 1 improves to 5. The third takes node 1. The last one is the old entry {8, 1}, which is skipped. The output is `[0 5 2]`.",
        },
        code: `package main

import (
	"container/heap"
	"fmt"
	"math"
)

type Entry struct {
	dist, node int
}

type Queue []Entry

func (q Queue) Len() int           { return len(q) }
func (q Queue) Less(i, j int) bool { return q[i].dist < q[j].dist }
func (q Queue) Swap(i, j int)      { q[i], q[j] = q[j], q[i] }
func (q *Queue) Push(x any)        { *q = append(*q, x.(Entry)) }

func (q *Queue) Pop() any {
	old := *q
	last := old[len(old)-1]
	*q = old[:len(old)-1]
	return last
}

func main() {
	graph := [][][2]int{{{1, 8}, {2, 2}}, {}, {{1, 3}}}
	dist := []int{0, math.MaxInt, math.MaxInt}
	queue := &Queue{{0, 0}}
	for queue.Len() > 0 {
		entry := heap.Pop(queue).(Entry)
		if entry.dist > dist[entry.node] {
			continue
		}
		for _, edge := range graph[entry.node] {
			next, total := edge[0], entry.dist+edge[1]
			if total < dist[next] {
				dist[next] = total
				heap.Push(queue, Entry{total, next})
			}
		}
	}
	fmt.Println(dist)
}`,
      },
      {
        title: { id: "Biaya, jalur, dan kesalahan umum", en: "Cost, paths, and common mistakes" },
        body: {
          id: "Dengan daftar tetangga dan heap, waktunya `O((V + E) log V)`. Versi tanpa queue yang memindai semua node tiap ronde butuh `O(V² + E)`, lebih lambat untuk graph yang edge-nya sedikit.\n\nUntuk mendapatkan jalurnya, catat node sebelumnya setiap kali `dist` membaik, lalu telusuri mundur dari tujuan.\n\nKesalahan umum: memakai Dijkstra dengan bobot negatif, memakai BFS untuk bobot berbeda, dan menghitung `math.MaxInt + weight`, yang overflow menjadi negatif. Di program atas, hanya jarak dari entry di queue yang ditambah, jadi aman.",
          en: "With neighbor lists and a heap, the time is `O((V + E) log V)`. A version without a queue that scans all nodes each round takes `O(V² + E)`, which is slower for graphs with few edges.\n\nTo get the path, record the previous node every time `dist` improves, then walk back from the target.\n\nCommon mistakes: using Dijkstra with negative weights, using BFS with unequal weights, and computing `math.MaxInt + weight`, which overflows to a negative number. In the program above only distances from queue entries are added to, so it is safe.",
        },
      },
      {
        title: { id: "Checklist sebelum menjawab", en: "Checklist before answering" },
        body: {
          id: "Pertama, cek arah edge. Kedua, pastikan tidak ada bobot negatif. Ketiga, tulis tabel `dist` dan isi queue. Keempat, di setiap langkah ambil entry dengan jarak terkecil, bukan yang baru saja dimasukkan. Kelima, baca hasil setelah queue kosong, karena jarak sementara masih bisa turun.",
          en: "First, check the direction of the edges. Second, make sure no weight is negative. Third, write a `dist` table and the contents of the queue. Fourth, in every step take the entry with the smallest distance, not the one added last. Fifth, read the results after the queue is empty, because a tentative distance can still drop.",
        },
      },
    ],
  },
  questions,
};

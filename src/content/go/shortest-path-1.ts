import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "shortest-path-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

/** A Go program with the priority queue of the lesson, ordered by distance and then by node. */
const withQueue = (main: string) => `package main

import (
	"container/heap"
	"fmt"
)

type Entry struct {
	dist, node int
}

type Queue []Entry

func (q Queue) Len() int { return len(q) }
func (q Queue) Less(i, j int) bool {
	return q[i].dist < q[j].dist || q[i].dist == q[j].dist && q[i].node < q[j].node
}
func (q Queue) Swap(i, j int) { q[i], q[j] = q[j], q[i] }
func (q *Queue) Push(x any)   { *q = append(*q, x.(Entry)) }

func (q *Queue) Pop() any {
	old := *q
	last := old[len(old)-1]
	*q = old[:len(old)-1]
	return last
}

func main() {
${main}
}`;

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
  {
    ...base,
    id: "go-shortest-path-1-walk-back",
    prompt: {
      id: "Edge {source, target, weight} berarah dan selalu dari nomor kecil ke nomor besar, jadi satu kali relaxation menurut urutan slice sudah cukup. Tulis semua output program, satu baris per fmt.Println().",
      en: "Edge {source, target, weight} is directed and always goes from a smaller to a larger number, so one pass of relaxation in slice order is enough. Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [2, 4, 3, 2, 3, 13],
      (int) => {
        const a = int(1, 3);
        const b = a + int(1, 2);
        const d = int(1, 2);
        const e = int(2, 4);
        return [a, b, d + b - a + int(1, 3), d, e, b + d + e + int(1, 4)];
      },
      ([a, b, c, d, e, f]) => ({
        explanation: {
          id: `Node 3 mula-mula dicatat lewat node 1 dengan jarak ${a + c}, lalu diganti lewat node 2 dengan ${b + d}. Node 4 mula-mula ${f} lewat edge langsung, lalu menjadi ${b + d + e}. Loop terakhir berjalan mundur mengikuti \`prev\`, jadi tujuan dicetak lebih dulu. Node 1 tidak ada di jalur, walaupun edge dari 0 ke 1 lebih murah daripada edge dari 0 ke 2.`,
          en: `Node 3 is first recorded through node 1 with distance ${a + c}, then replaced through node 2 with ${b + d}. Node 4 is first ${f} through the direct edge, then becomes ${b + d + e}. The last loop walks backward along \`prev\`, so the target is printed first. Node 1 is not on the path, although the edge from 0 to 1 is cheaper than the edge from 0 to 2.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	edges := [][3]int{{0, 1, ${a}}, {0, 2, ${b}}, {0, 4, ${f}}, {1, 3, ${c}}, {2, 3, ${d}}, {3, 4, ${e}}}
	dist := []int{0, 1000, 1000, 1000, 1000}
	prev := []int{-1, -1, -1, -1, -1}
	for _, edge := range edges {
		source, target, weight := edge[0], edge[1], edge[2]
		if dist[source]+weight < dist[target] {
			dist[target] = dist[source] + weight
			prev[target] = source
		}
	}
	for v := 4; v != -1; v = prev[v] {
		fmt.Println(v, dist[v])
	}
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-shortest-path-1-stop-early",
    prompt: {
      id: "Edge berarah: A -> B (5), A -> G (40), B -> C (6), B -> G (25), C -> G (7). Kita hanya perlu jarak dari A ke G. Jarak berapa yang dilaporkan oleh dua cara berhenti ini?",
      en: "Directed edges: A -> B (5), A -> G (40), B -> C (6), B -> G (25), C -> G (7). We only need the distance from A to G. What distance do these two ways of stopping report?",
    },
    choices: [
      {
        prompt: {
          id: "Berhenti saat entry G keluar lewat heap.Pop",
          en: "Stop when the entry of G comes out of heap.Pop",
        },
        options: options("18", "30", "40"),
      },
      {
        prompt: { id: "Berhenti begitu G pertama kali di-heap.Push", en: "Stop as soon as G is first given to heap.Push" },
        options: options("40", "30", "18"),
      },
    ],
    explanation: {
      id: "G dimasukkan dengan 40 saat A diproses, lalu dengan 30 lewat B dan 18 lewat C. Jarak baru final saat entry G keluar dari queue, bukan saat dimasukkan. Saat itu semua node yang lebih dekat sudah diproses.",
      en: "G is pushed with 40 when A is processed, then with 30 through B and 18 through C. A distance is final when the entry of G comes out of the queue, not when it is pushed. By then every nearer node has been processed.",
    },
    task: { type: "choice", answers: [0, 0] },
  },
  {
    ...base,
    id: "go-shortest-path-1-small-infinity",
    prompt: {
      id: "Program ini memakai angka far sebagai tanda belum tercapai. Edge {source, target, weight} berarah. Tulis semua output program, satu baris per fmt.Println().",
      en: "This program uses the number far to mean not reached yet. Edge {source, target, weight} is directed. Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [80, 17, 14, 55],
      (int) => {
        const far = int(5, 9) * 10;
        const a = int(10, 20);
        const b = int(10, 20);
        return [far, a, b, far - a - b + int(1, 15)];
      },
      ([far, a, b, c]) => ({
        explanation: {
          id: `Node 1 dan 2 mendapat ${a} dan ${a + b}. Jalur ke node 3 berbobot ${a + b + c}, tetapi \`${a + b + c} < ${far}\` bernilai false, jadi jaraknya tidak pernah diganti dan dicetak -1 seperti node 4. Tanda tak hingga harus lebih besar dari jalur mana pun, misalnya \`math.MaxInt\` yang tidak pernah ditambah bobot.`,
          en: `Nodes 1 and 2 get ${a} and ${a + b}. The path to node 3 weighs ${a + b + c}, but \`${a + b + c} < ${far}\` is false, so its distance is never replaced and -1 is printed, as for node 4. The mark for infinity must be larger than any path, for example \`math.MaxInt\` that no weight is ever added to.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	far := ${far}
	dist := []int{0, far, far, far, far}
	edges := [][3]int{{0, 1, ${a}}, {1, 2, ${b}}, {2, 3, ${c}}}
	for _, edge := range edges {
		cost := dist[edge[0]] + edge[2]
		if cost < dist[edge[1]] {
			dist[edge[1]] = cost
		}
	}
	for v := 1; v < 5; v++ {
		if dist[v] == far {
			fmt.Println(v, -1)
		} else {
			fmt.Println(v, dist[v])
		}
	}
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-shortest-path-1-stale-entries",
    prompt: {
      id: "Program ini menjalankan Dijkstra dengan priority queue dari container/heap. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program runs Dijkstra with a priority queue from container/heap. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [3, 2, 6, 3, 6],
      (int) => {
        const b = int(1, 4);
        const c = int(2, 4);
        const gap = int(1, 3);
        const e = gap + int(1, 3);
        return [b, c, b + c + gap, e, c + e + int(1, 4)];
      },
      ([b, c, a, e, d]) => ({
        explanation: {
          id: `Node 1 masuk queue dua kali, dengan ${a} lalu ${b + c}. Node 3 juga dua kali, dengan ${b + d} lalu ${b + c + e}. Entry yang lebih mahal keluar belakangan dan dilewati: jarak ${a} dan ${b + d}. Karena itu \`skipped\` menjadi 2.`,
          en: `Node 1 enters the queue twice, with ${a} and then ${b + c}. Node 3 also enters twice, with ${b + d} and then ${b + c + e}. The more expensive entry comes out later and is skipped: distances ${a} and ${b + d}. That is why \`skipped\` becomes 2.`,
        },
        task: {
          type: "trace",
          code: withQueue(`	graph := [][][2]int{{{1, ${a}}, {2, ${b}}}, {{3, ${e}}}, {{1, ${c}}, {3, ${d}}}, {}}
	dist := []int{0, 1000, 1000, 1000}
	queue := &Queue{{0, 0}}
	skipped := 0
	for queue.Len() > 0 {
		entry := heap.Pop(queue).(Entry)
		if entry.dist > dist[entry.node] {
			skipped++
		} else {
			for _, edge := range graph[entry.node] {
				next, total := edge[0], entry.dist+edge[1]
				if total < dist[next] {
					dist[next] = total
					heap.Push(queue, Entry{total, next})
				}
			}
		}
		d, left := entry.dist, queue.Len()
		fmt.Println(d, left)
	}`),
          checkpoints: [
            { line: 47, visit: 3, variables: ["d", "left", "skipped"] },
            { line: 47, visit: 4, variables: ["d", "left", "skipped"] },
            { line: 47, visit: 6, variables: ["d", "left", "skipped"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-shortest-path-1-two-starts",
    prompt: {
      id: "Lima kota berjajar, dan jalannya dua arah. Rumah sakit ada di node 0 dan node 4, jadi keduanya mulai dengan jarak 0. Jika dua jarak sama, node bernomor kecil keluar lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1, 2, 3].",
      en: "Five towns stand in a row, and the roads go both ways. There are hospitals at node 0 and node 4, so both start with distance 0. If two distances are equal, the smaller node number comes out first. Fill in the variables right after the given line has run. Write a slice like [1, 2, 3].",
    },
    ...varying(
      [4, 3, 6, 3],
      (int) => {
        const right = int(1, 3);
        const left = right + int(1, 3);
        const b = int(1, 3);
        return [left, b, left + b - right + int(1, 3), right];
      },
      ([a, b, c, d]) => ({
        explanation: {
          id: `Node 0 dan 4 keluar lebih dulu karena jaraknya 0. Lalu node 3 (${d}) memberi node 2 jarak ${d + c}. Setelah itu node 1 (${a}) memperbaikinya menjadi ${a + b}. Dengan dua titik awal di queue, setiap node mendapat jarak ke rumah sakit terdekat dalam satu kali jalan.`,
          en: `Nodes 0 and 4 come out first because their distance is 0. Then node 3 (${d}) gives node 2 the distance ${d + c}. After that node 1 (${a}) improves it to ${a + b}. With two start points in the queue, every node gets the distance to its nearest hospital in a single run.`,
        },
        task: {
          type: "trace",
          code: withQueue(`	graph := [][][2]int{{{1, ${a}}}, {{0, ${a}}, {2, ${b}}}, {{1, ${b}}, {3, ${c}}}, {{2, ${c}}, {4, ${d}}}, {{3, ${d}}}}
	dist := []int{0, 100, 100, 100, 0}
	queue := &Queue{{0, 0}, {0, 4}}
	for queue.Len() > 0 {
		entry := heap.Pop(queue).(Entry)
		node := entry.node
		if entry.dist > dist[node] {
			continue
		}
		for _, edge := range graph[node] {
			next, total := edge[0], entry.dist+edge[1]
			if total < dist[next] {
				dist[next] = total
				heap.Push(queue, Entry{total, next})
			}
		}
		fmt.Println(node)
	}`),
          checkpoints: [
            { line: 45, visit: 2, variables: ["node", "dist"] },
            { line: 45, visit: 3, variables: ["node", "dist"] },
            { line: 45, visit: 4, variables: ["node", "dist"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-shortest-path-1-add-constant",
    prompt: {
      id: "Edge berarah: A -> B (8), B -> C (-6), A -> C (5). Untuk menghilangkan bobot negatif, seseorang menambah 6 ke setiap edge, lalu mencari jalur termurah dari A ke C.",
      en: "Directed edges: A -> B (8), B -> C (-6), A -> C (5). To get rid of the negative weight, someone adds 6 to every edge and then looks for the cheapest path from A to C.",
    },
    choices: [
      {
        prompt: { id: "Jalur termurah sebelum dan sesudah diubah", en: "Cheapest path before and after the change" },
        options: [
          { id: "Sebelum A, B, C. Sesudah A, B, C", en: "Before A, B, C. After A, B, C" },
          { id: "Sebelum A, C. Sesudah A, C", en: "Before A, C. After A, C" },
          { id: "Sebelum A, B, C. Sesudah A, C", en: "Before A, B, C. After A, C" },
        ],
      },
      {
        prompt: { id: "Apa sebabnya?", en: "What is the reason?" },
        options: [
          { id: "Jalur dengan lebih banyak edge mendapat tambahan lebih banyak", en: "A path with more edges gets the addition more times" },
          { id: "Setiap jalur bertambah 6, jadi urutannya tetap", en: "Every path grows by 6, so the order stays" },
          { id: "Bobot 0 tidak boleh dipakai pada jalur termurah", en: "A weight of 0 may not be used on a cheapest path" },
        ],
      },
    ],
    explanation: {
      id: "Sebelum diubah, A, B, C berbobot 8 - 6 = 2 dan A, C berbobot 5. Sesudah diubah menjadi 14 + 0 = 14 dan 11. Jalur dua edge bertambah 12, jalur satu edge hanya 6. Jadi menggeser semua bobot tidak bisa dipakai untuk menyiasati bobot negatif.",
      en: "Before the change, A, B, C weighs 8 - 6 = 2 and A, C weighs 5. After it they are 14 + 0 = 14 and 11. The path with two edges grows by 12, the one with one edge only by 6. So shifting every weight is no way around negative weights.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "go-shortest-path-1-scan-cost",
    prompt: {
      id: "work(n) menjalankan Dijkstra tanpa queue pada rantai 0 -> 1 -> ... -> n - 1. Hitung hanya pemanggilan fmt.Println(): satu per node yang dilihat saat mencari yang terdekat, dan satu per edge yang di-relax. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) runs Dijkstra without a queue on the chain 0 -> 1 -> ... -> n - 1. Count only the fmt.Println() calls: one per node looked at while searching for the nearest, and one per edge relaxed. How many are there for the n in the call, what is the formula, and how does it grow?",
    },
    ...varying(
      13,
      (int) => int(6, 30),
      (n) => ({
        explanation: {
          id: `Ada ${n} ronde, dan tiap ronde melihat ${n} node, jadi ${n * n} baris. Edge-nya hanya ${n - 1}. Totalnya n² + n - 1 = ${n * n + n - 1}. Edge sedikit pun tidak mengurangi biaya pencarian node terdekat. Bagian itulah yang dipercepat oleh heap.`,
          en: `There are ${n} rounds and each one looks at ${n} nodes, so ${n * n} lines. There are only ${n - 1} edges. The total is n² + n - 1 = ${n * n + n - 1}. Having few edges does not lower the cost of finding the nearest node. That is the part a heap speeds up.`,
        },
        task: {
          type: "complexity",
          code: `func work(n int) {
	dist := make([]int, n)
	done := make([]bool, n)
	for i := 1; i < n; i++ {
		dist[i] = 1000
	}
	for range n {
		node := -1
		for v := range n {
			fmt.Println("look", v)
			if !done[v] && (node == -1 || dist[v] < dist[node]) {
				node = v
			}
		}
		done[node] = true
		if node+1 < n {
			fmt.Println("relax", node)
			dist[node+1] = dist[node] + 1
		}
	}
}`,
          call: "work(n)",
          n,
          formula: "n*n+n-1",
          growth: "quadratic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-shortest-path-1-grid",
    prompt: {
      id: "grid berisi biaya masuk setiap kotak, bulat dari 0 sampai 100, dengan 1 sampai 8 baris dan 1 sampai 8 kolom. Kamu mulai di kiri atas dan mau ke kanan bawah. Kamu boleh bergerak ke atas, bawah, kiri, atau kanan. Tulis cheapestRoute(grid) yang mengembalikan total biaya termurah dari semua kotak yang dilewati, termasuk kotak awal dan akhir. Package `math` bisa dipakai tanpa import.",
      en: "grid holds the cost to enter every cell, whole numbers from 0 to 100, with 1 to 8 rows and 1 to 8 columns. You start at the top left and want to reach the bottom right. You may move up, down, left or right. Write cheapestRoute(grid), which returns the cheapest total cost of all cells on the way, including the first and the last one. The `math` package works without an import.",
    },
    starter: `func cheapestRoute(grid [][]int) int {
	return 0
}`,
    solution: `func cheapestRoute(grid [][]int) int {
	rows, cols := len(grid), len(grid[0])
	dist := make([]int, rows*cols)
	done := make([]bool, rows*cols)
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dist[0] = grid[0][0]
	moves := [][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	for range rows * cols {
		node := -1
		for i := range dist {
			if !done[i] && (node == -1 || dist[i] < dist[node]) {
				node = i
			}
		}
		done[node] = true
		for _, move := range moves {
			r, c := node/cols+move[0], node%cols+move[1]
			if r >= 0 && r < rows && c >= 0 && c < cols {
				dist[r*cols+c] = min(dist[r*cols+c], dist[node]+grid[r][c])
			}
		}
	}
	return dist[rows*cols-1]
}`,
    explanation: {
      id: "Setiap kotak adalah node, dan edge ke kotak tetangga berbobot biaya masuk kotak itu. Bobotnya tidak negatif, jadi Dijkstra berlaku. Jarak awal adalah biaya kotak pertama, bukan 0. Jalur termurah bisa berbelok ke kiri atau naik, jadi mengisi tabel hanya dari atas dan kiri tidak cukup. Grid yang terhubung membuat setiap node yang dipilih sudah punya jarak nyata.",
      en: "Every cell is a node, and the edge into a neighbor cell weighs the cost of entering it. No weight is negative, so Dijkstra applies. The start distance is the cost of the first cell, not 0. The cheapest path may turn left or go up, so filling a table only from above and from the left is not enough. Since the grid is connected, every node picked already has a real distance.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestRoute([][]int{{3, 5, 3}, {3, 7, 3}, {6, 4, 3}})", expected: "17" },
        { call: "cheapestRoute([][]int{{4, 4, 4}, {99, 99, 4}, {4, 4, 4}, {4, 99, 99}, {4, 4, 4}})", expected: "44" },
        { call: "cheapestRoute([][]int{{4}})", expected: "4", hidden: true },
        { call: "cheapestRoute([][]int{{5, 99, 5, 5, 5}, {5, 99, 5, 99, 5}, {5, 5, 5, 99, 5}})", expected: "55", hidden: true },
        { call: "cheapestRoute([][]int{{0, 0}, {0, 0}, {0, 0}})", expected: "0", hidden: true },
        { call: "cheapestRoute([][]int{{3}, {4}, {5}})", expected: "12", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-shortest-path-1-signal-bug",
    prompt: {
      id: "Sinyal dikirim dari start. Edge {source, target, weight} berarah, weight adalah lama kirim, bulat dari 0 sampai 1000, dan node bernomor 0 sampai n - 1, dengan 1 ≤ n ≤ 20. Ada paling banyak 100 edge. signalTime(n, edges, start) harus mengembalikan waktu paling awal saat semua node sudah menerima sinyal lewat jalur tercepat masing-masing, atau -1 jika ada node yang tidak pernah menerimanya. Package `math` bisa dipakai tanpa import. Kode ini salah. Cari dan perbaiki.",
      en: "A signal is sent from start. Edge {source, target, weight} is directed, weight is the travel time, a whole number from 0 to 1000, and nodes are numbered 0 to n - 1, with 1 ≤ n ≤ 20. There are at most 100 edges. signalTime(n, edges, start) must return the earliest time at which every node has received the signal along its fastest path, or -1 if some node never gets it. The `math` package works without an import. This code is wrong. Find and fix the bug.",
    },
    starter: `func signalTime(n int, edges [][]int, start int) int {
	dist := make([]int, n)
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dist[start] = 0
	queue := []int{start}
	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]
		for _, edge := range edges {
			if edge[0] == node && dist[edge[1]] == math.MaxInt {
				dist[edge[1]] = dist[node] + edge[2]
				queue = append(queue, edge[1])
			}
		}
	}
	slowest := 0
	for _, d := range dist {
		slowest = max(slowest, d)
	}
	if slowest == math.MaxInt {
		return -1
	}
	return slowest
}`,
    solution: `func signalTime(n int, edges [][]int, start int) int {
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
			if edge[0] == node {
				dist[edge[1]] = min(dist[edge[1]], dist[node]+edge[2])
			}
		}
	}
	slowest := 0
	for _, d := range dist {
		slowest = max(slowest, d)
	}
	if slowest == math.MaxInt {
		return -1
	}
	return slowest
}`,
    explanation: {
      id: "Kode awal seperti BFS: jarak sebuah node dikunci saat pertama ditemukan, padahal jalur dengan edge lebih banyak bisa lebih cepat. Pakai Dijkstra, yaitu ganti jarak setiap kali ada yang lebih murah dan proses node terdekat lebih dulu. Jawabannya adalah jarak terbesar di antara semua node.",
      en: "The starting code behaves like BFS: the distance of a node is fixed when it is first found, although a path with more edges can be faster. Use Dijkstra: replace a distance whenever a cheaper one appears and process the nearest node first. The answer is the largest distance over all nodes.",
    },
    task: {
      type: "code",
      tests: [
        { call: "signalTime(4, [][]int{{0, 1, 20}, {0, 2, 4}, {2, 1, 5}, {1, 3, 4}}, 0)", expected: "13" },
        { call: "signalTime(3, [][]int{{0, 1, 8}}, 0)", expected: "-1" },
        { call: "signalTime(1, [][]int{}, 0)", expected: "0", hidden: true },
        { call: "signalTime(3, [][]int{{2, 0, 5}, {2, 1, 11}}, 2)", expected: "11", hidden: true },
        { call: "signalTime(3, [][]int{{0, 1, 0}, {1, 2, 0}, {0, 2, 3}}, 0)", expected: "0", hidden: true },
        { call: "signalTime(4, [][]int{{0, 3, 4}, {0, 1, 13}, {3, 1, 5}, {1, 2, 1}}, 0)", expected: "10", hidden: true },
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

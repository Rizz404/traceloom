import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bfs-2" };

const questions: Question[] = [
  {
    ...base,
    id: "go-bfs-2-dist-trace",
    prompt: {
      id: "Edge tidak berarah dan tanpa bobot. dist[v] bernilai -1 selama v belum ditemukan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [0 1].",
      en: "The edges are undirected and unweighted. dist[v] is -1 while v has not been found. Fill in the variables right after the given line has run. Write a slice like [0 1].",
    },
    explanation: {
      id: "Jarak neighbor baru adalah jarak u ditambah 1, dan diisi sekali saja. Vertex 1 mendapat jarak 2 lewat vertex 3. Saat vertex 2 diproses, dist[1] bukan -1 lagi, jadi tidak berubah.",
      en: "The distance of a new neighbor is the distance of u plus 1, and it is set only once. Vertex 1 gets distance 2 through vertex 3. When vertex 2 is processed, dist[1] is no longer -1, so it does not change.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{3, 2}, {3, 2, 4}, {0, 1}, {0, 1}, {1}}
	dist := []int{0, -1, -1, -1, -1}
	queue := []int{0}
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		for _, v := range graph[u] {
			if dist[v] == -1 {
				dist[v] = dist[u] + 1
				queue = append(queue, v)
			}
		}
	}
	fmt.Println(dist)
}`,
      checkpoints: [
        { line: 14, visit: 2, variables: ["u", "dist"] },
        { line: 14, visit: 3, variables: ["u", "dist"] },
        { line: 14, visit: 4, variables: ["u", "dist"] },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-2-which-path",
    prompt: {
      id: "BFS mulai dari 0. parent[v] diisi saat v pertama kali ditemukan, dan neighbor diperiksa sesuai urutan daftar. Jalur ke 4 dibaca dengan mengikuti parent.",
      en: "BFS starts at 0. parent[v] is set when v is first found, and neighbors are checked in list order. The path to 4 is read by following parent.",
    },
    code: `package main

var graph = [][]int{
	{2, 1},    // 0
	{0, 3},    // 1
	{0, 3},    // 2
	{1, 2, 4}, // 3
	{3},       // 4
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "parent[3]", en: "parent[3]" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Jalur terpendek yang dihasilkan", en: "The shortest path produced" },
        options: [
          { id: "0, 2, 3, 4", en: "0, 2, 3, 4" },
          { id: "0, 1, 3, 4", en: "0, 1, 3, 4" },
          { id: "0, 4", en: "0, 4" },
        ],
      },
    ],
    explanation: {
      id: "Dari 0, vertex 2 masuk queue sebelum 1, sehingga 2 yang pertama menemukan 3, walaupun daftar 3 menyebut 1 lebih dulu. Ada dua jalur terpendek berpanjang 3 edge, dan urutan BFS menentukan mana yang dipilih.",
      en: "From 0, vertex 2 enters the queue before 1, so 2 is the one that first finds 3, even though the list of 3 names 1 first. There are two shortest paths with 3 edges, and the BFS order decides which one is picked.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "go-bfs-2-steps",
    prompt: {
      id: "graph adalah adjacency list tanpa bobot dengan paling banyak 100 vertex, boleh berarah. Tulis steps(graph, start, goal) yang mengembalikan jumlah edge paling sedikit dari start ke goal. Jika start sama dengan goal, hasilnya 0. Jika goal tidak bisa dicapai, hasilnya -1. Kedua vertex selalu ada.",
      en: "graph is an unweighted adjacency list with at most 100 vertices and may be directed. Write steps(graph, start, goal), which returns the fewest edges from start to goal. If start equals goal, the result is 0. If goal cannot be reached, the result is -1. Both vertices always exist.",
    },
    starter: `func steps(graph [][]int, start int, goal int) int {
	return 0
}`,
    solution: `func steps(graph [][]int, start int, goal int) int {
	dist := make([]int, len(graph))
	for i := range dist {
		dist[i] = -1
	}
	dist[start] = 0
	queue := []int{start}
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		if u == goal {
			return dist[u]
		}
		for _, v := range graph[u] {
			if dist[v] == -1 {
				dist[v] = dist[u] + 1
				queue = append(queue, v)
			}
		}
	}
	return -1
}`,
    explanation: {
      id: "BFS menemukan vertex berurutan menurut jarak, jadi saat goal keluar dari queue jaraknya sudah minimum. Slice dist diisi -1 dulu, karena zero value 0 bisa tertukar dengan jarak ke start. Menghitung banyaknya vertex yang sudah diproses bukan jarak.",
      en: "BFS finds vertices in order of distance, so when goal leaves the queue its distance is already the smallest. The dist slice is filled with -1 first, because the zero value 0 could be mistaken for the distance to start. The number of vertices processed so far is not the distance.",
    },
    task: {
      type: "code",
      tests: [
        { call: "steps([][]int{{1, 2}, {3}, {3}, {}}, 0, 3)", expected: "2" },
        { call: "steps([][]int{{1}, {}}, 1, 0)", expected: "-1" },
        { call: "steps([][]int{{}}, 0, 0)", expected: "0", hidden: true },
        { call: "steps([][]int{{1, 3}, {2}, {4}, {4}, {}}, 0, 4)", expected: "2", hidden: true },
        { call: "steps([][]int{{1}, {2}, {0}, {}}, 0, 3)", expected: "-1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-2-grid-output",
    prompt: {
      id: "Pada grid, 0 adalah jalan dan 1 adalah tembok. Gerak hanya ke bawah, atas, kanan, dan kiri. Tulis semua output program, satu baris per fmt.Println().",
      en: "In the grid, 0 is open and 1 is a wall. Moves go only down, up, right and left. Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Sel dicetak saat keluar dari queue, beserta jaraknya. Arah diperiksa dengan urutan bawah, atas, kanan, kiri. Tembok di (0, 1) dan (1, 1) memaksa jalur turun dulu, sehingga sel (0, 2) baru dicapai pada jarak 6. Batas diperiksa lebih dulu, karena index -1 membuat program panic.",
      en: "A cell is printed when it leaves the queue, with its distance. Directions are checked in the order down, up, right, left. The walls at (0, 1) and (1, 1) force the route down first, so cell (0, 2) is reached only at distance 6. The bounds are checked first, because index -1 makes the program panic.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	grid := [][]int{{0, 1, 0}, {0, 1, 0}, {0, 0, 0}}
	moves := [][]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	var seen [3][3]bool
	seen[0][0] = true
	queue := [][]int{{0, 0, 0}}
	for len(queue) > 0 {
		cell := queue[0]
		queue = queue[1:]
		fmt.Println(cell[0], cell[1], cell[2])
		for _, move := range moves {
			r, c := cell[0]+move[0], cell[1]+move[1]
			if r >= 0 && r < 3 && c >= 0 && c < 3 && grid[r][c] == 0 && !seen[r][c] {
				seen[r][c] = true
				queue = append(queue, []int{r, c, cell[2] + 1})
			}
		}
	}
}`,
    },
  },
  {
    ...base,
    id: "go-bfs-2-weights",
    prompt: {
      id: "Graph berarah dengan bobot: 0 -> 1 berbobot 8, 0 -> 2 berbobot 3, dan 2 -> 1 berbobot 1. Jarak adalah jumlah bobot. BFS biasa mengabaikan bobot.",
      en: "A directed weighted graph: 0 -> 1 has weight 8, 0 -> 2 has weight 3 and 2 -> 1 has weight 1. Distance is the sum of weights. Plain BFS ignores weights.",
    },
    choices: [
      {
        prompt: { id: "Jalur ke 1 yang ditemukan BFS", en: "The path to 1 that BFS finds" },
        options: [
          { id: "0, 2, 1", en: "0, 2, 1" },
          { id: "0, 1", en: "0, 1" },
          { id: "Tidak ada jalur", en: "No path" },
        ],
      },
      {
        prompt: { id: "Jarak terkecil yang sebenarnya ke 1", en: "The true smallest distance to 1" },
        options: [
          { id: "8", en: "8" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "BFS meminimalkan jumlah edge, jadi ia memilih edge langsung yang hanya satu langkah. Total bobot jalur itu 8, padahal lewat 2 hanya 3 + 1 = 4. BFS benar untuk jarak hanya jika semua edge sama beratnya.",
      en: "BFS minimizes the number of edges, so it picks the direct edge, which is one step. That path weighs 8, while going through 2 costs only 3 + 1 = 4. BFS gives correct distances only when all edges weigh the same.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "go-bfs-2-grid-steps",
    prompt: {
      id: "grid berisi 0 (jalan) dan 1 (tembok), dengan semua baris sama panjang, minimal satu sel, dan paling banyak 20 baris serta 20 kolom. Tulis gridSteps(grid) yang mengembalikan jumlah langkah paling sedikit dari sel kiri atas ke sel kanan bawah, bergerak hanya ke atas, bawah, kiri, atau kanan lewat sel 0. Jika tidak bisa, termasuk saat sel awal atau tujuan adalah tembok, kembalikan -1.",
      en: "grid holds 0 (open) and 1 (wall), all rows have the same length, there is at least one cell, and there are at most 20 rows and 20 columns. Write gridSteps(grid), which returns the fewest moves from the top left cell to the bottom right cell, moving only up, down, left or right through 0 cells. If that is impossible, including when the start or goal is a wall, return -1.",
    },
    starter: `func gridSteps(grid [][]int) int {
	return 0
}`,
    solution: `func gridSteps(grid [][]int) int {
	if grid[0][0] == 1 {
		return -1
	}
	rows, cols := len(grid), len(grid[0])
	moves := [][]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	seen := make([][]bool, rows)
	for i := range seen {
		seen[i] = make([]bool, cols)
	}
	seen[0][0] = true
	queue := [][]int{{0, 0, 0}}
	for len(queue) > 0 {
		cell := queue[0]
		queue = queue[1:]
		if cell[0] == rows-1 && cell[1] == cols-1 {
			return cell[2]
		}
		for _, move := range moves {
			r, c := cell[0]+move[0], cell[1]+move[1]
			if r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] == 0 && !seen[r][c] {
				seen[r][c] = true
				queue = append(queue, []int{r, c, cell[2] + 1})
			}
		}
	}
	return -1
}`,
    explanation: {
      id: "Sel adalah vertex, dan sel bebas yang bersebelahan terhubung oleh edge. BFS memberi jumlah langkah minimum. Hanya bergerak ke kanan dan bawah tidak cukup, karena jalur bisa harus naik atau mundur.",
      en: "Cells are vertices, and neighboring open cells are linked by edges. BFS gives the fewest moves. Moving only right and down is not enough, because a route may have to go up or back.",
    },
    task: {
      type: "code",
      tests: [
        { call: "gridSteps([][]int{{0, 0}, {1, 0}})", expected: "2" },
        { call: "gridSteps([][]int{{0, 1}, {1, 0}})", expected: "-1" },
        { call: "gridSteps([][]int{{0}})", expected: "0", hidden: true },
        { call: "gridSteps([][]int{{1, 0}})", expected: "-1", hidden: true },
        { call: "gridSteps([][]int{{0, 0}, {0, 1}})", expected: "-1", hidden: true },
        { call: "gridSteps([][]int{{0, 1, 0, 0, 0}, {0, 1, 0, 1, 0}, {0, 0, 0, 1, 0}})", expected: "10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-2-shortcut-path",
    prompt: {
      id: "Graph ini rantai tidak berarah 0, 1, 2, dan seterusnya, ditambah satu edge pintas dari 0 ke k. Program mencari jalur terpendek ke vertex terakhir. Tulis semua output program, satu baris per fmt.Println().",
      en: "This graph is an undirected chain 0, 1, 2 and so on, plus one shortcut edge from 0 to k. The program looks for the shortest path to the last vertex. Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [8, 5],
      (int) => {
        const n = int(7, 11);
        return [n, int(3, n - 2)];
      },
      ([n, k]) => ({
        explanation: {
          id: `Lewat edge pintas, BFS menemukan ${k} hanya satu langkah dari 0, lalu maju sampai ${n - 1}. Jalurnya punya ${n - k} edge, padahal lewat rantai saja ${n - 1} edge. Vertex 1 ada di rantai tetapi tidak ada di jalur terpendek.`,
          en: `Through the shortcut, BFS finds ${k} just one step from 0, then moves on to ${n - 1}. That path has ${n - k} edges, while the chain alone needs ${n - 1}. Vertex 1 is on the chain but not on the shortest path.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	n := ${n}
	k := ${k}
	graph := make([][]int, n)
	for i := 1; i < n; i++ {
		graph[i-1] = append(graph[i-1], i)
		graph[i] = append(graph[i], i-1)
	}
	graph[0] = append(graph[0], k)
	graph[k] = append(graph[k], 0)
	parent := make([]int, n)
	for i := range n {
		parent[i] = -1
	}
	queue := []int{0}
	for head := 0; head < len(queue); head++ {
		for _, v := range graph[queue[head]] {
			if v == 0 || parent[v] != -1 {
				continue
			}
			parent[v] = queue[head]
			queue = append(queue, v)
		}
	}
	path := []int{n - 1}
	for v := n - 1; parent[v] != -1; v = parent[v] {
		path = append([]int{parent[v]}, path...)
	}
	fmt.Println(path)
	fmt.Println(len(path) - 1)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bfs-2-one-way",
    prompt: {
      id: "Edge graph ini berarah dan hanya menunjuk dari i ke i + 1. BFS mulai dari s. Tulis semua output program, satu baris per fmt.Println().",
      en: "The edges of this graph are directed and only point from i to i + 1. BFS starts at s. Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [6, 3],
      (int) => {
        const n = int(5, 10);
        return [n, int(2, n - 2)];
      },
      ([n, s]) => ({
        explanation: {
          id: `Vertex di bawah ${s} tidak bisa dicapai karena edge hanya menunjuk ke angka yang lebih besar, jadi jaraknya tetap -1. Jarak ${s} ke dirinya sendiri adalah 0, dan vertex ${n - 1} berjarak ${n - 1 - s}.`,
          en: `Vertices below ${s} cannot be reached because edges only point to larger numbers, so their distance stays -1. The distance from ${s} to itself is 0, and vertex ${n - 1} is ${n - 1 - s} away.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	n := ${n}
	s := ${s}
	graph := make([][]int, n)
	for i := range n - 1 {
		graph[i] = []int{i + 1}
	}
	dist := make([]int, n)
	for i := range n {
		dist[i] = -1
	}
	dist[s] = 0
	queue := []int{s}
	for head := 0; head < len(queue); head++ {
		for _, v := range graph[queue[head]] {
			if dist[v] == -1 {
				dist[v] = dist[queue[head]] + 1
				queue = append(queue, v)
			}
		}
	}
	fmt.Println(dist)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bfs-2-two-sources",
    prompt: {
      id: "BFS ini mulai dengan dua vertex sekaligus di queue: 0 dan b, keduanya berjarak 0. Graph-nya rantai 0 sampai n - 1. Tulis semua output program, satu baris per fmt.Println().",
      en: "This BFS starts with two vertices in the queue at once: 0 and b, both at distance 0. The graph is a chain from 0 to n - 1. Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [9, 6],
      (int) => {
        const n = int(7, 11);
        return [n, int(3, n - 2)];
      },
      ([n, b]) => ({
        explanation: {
          id: `Karena kedua sumber masuk queue dengan jarak 0, tiap vertex mendapat jarak ke sumber yang paling dekat. Vertex 1 berjarak 1 dari 0, sedangkan vertex ${n - 1} berjarak ${n - 1 - b} dari ${b}. Cukup satu BFS, tidak perlu dua.`,
          en: `Because both sources enter the queue at distance 0, every vertex gets the distance to the nearest source. Vertex 1 is 1 away from 0, while vertex ${n - 1} is ${n - 1 - b} away from ${b}. One BFS is enough, two are not needed.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	n := ${n}
	b := ${b}
	dist := make([]int, n)
	for i := range n {
		dist[i] = -1
	}
	dist[0] = 0
	dist[b] = 0
	queue := []int{0, b}
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		for _, v := range []int{u - 1, u + 1} {
			if v < 0 || v >= n || dist[v] != -1 {
				continue
			}
			dist[v] = dist[u] + 1
			queue = append(queue, v)
		}
	}
	fmt.Println(dist)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bfs-2-parent-trace",
    prompt: {
      id: "Graph ini berarah. parent[v] bernilai -1 selama v belum ditemukan, dan neighbor diperiksa sesuai urutan daftar. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
      en: "This graph is directed. parent[v] is -1 while v has not been found, and neighbors are checked in list order. Fill in the variables right after the given line has run. Write a slice like [1 2].",
    },
    explanation: {
      id: "parent diisi sekali, oleh vertex yang pertama menemukan. Vertex 3 ditemukan dari vertex 2. Vertex lain yang juga punya edge ke sana datang belakangan dan tidak mengubahnya.",
      en: "parent is set once, by the vertex that finds it first. Vertex 3 is found from vertex 2. Another vertex with an edge to it comes later and does not change it.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{2, 4}, {}, {1, 3}, {}, {3, 1}}
	parent := []int{-1, -1, -1, -1, -1}
	seen := make([]bool, 5)
	seen[0] = true
	queue := []int{0}
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		for _, v := range graph[u] {
			if !seen[v] {
				seen[v] = true
				parent[v] = u
				queue = append(queue, v)
			}
		}
	}
	fmt.Println(parent)
}`,
      checkpoints: [
        { line: 17, visit: 2, variables: ["parent", "queue"] },
        { line: 17, visit: 3, variables: ["parent", "queue"] },
        { line: 17, visit: 4, variables: ["parent", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-2-walk-back",
    prompt: {
      id: "parent sudah diisi oleh BFS dari vertex 0. Program membaca jalur ke sebuah tujuan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
      en: "parent has been filled by a BFS from vertex 0. The program reads the path to a goal. Fill in the variables right after the given line has run. Write a slice like [1 2].",
    },
    explanation: {
      id: "Jalur dibaca mundur: dari tujuan 3, ikuti parent sampai -1. Karena itu path terisi dari tujuan ke awal, yaitu 3 1 2 4 5 0. Jika dibalik, itulah jalur 0 5 4 2 1 3. Index slice adalah vertex, isinya vertex sebelumnya.",
      en: "The path is read backwards: from the goal 3, follow parent until -1. So path fills from goal to start: 3 1 2 4 5 0. Reversed, that is the path 0 5 4 2 1 3. The slice index is a vertex, the value is the one before it.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	parent := []int{-1, 2, 4, 1, 5, 0}
	path := []int{}
	v := 3
	for v != -1 {
		path = append(path, v)
		v = parent[v]
	}
	fmt.Println(path)
}`,
      checkpoints: [
        { line: 11, visit: 2, variables: ["v", "path"] },
        { line: 11, visit: 3, variables: ["v", "path"] },
        { line: 11, visit: 4, variables: ["v", "path"] },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-2-direction",
    prompt: {
      id: "Graph ini berarah dan tanpa bobot. Jarak dihitung dalam jumlah edge.",
      en: "This graph is directed and unweighted. Distance is counted in edges.",
    },
    code: `package main

var graph = [][]int{
	{2},    // 0
	{0, 4}, // 1
	{3},    // 2
	{4},    // 3
	{1},    // 4
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Jarak dari 1 ke 0", en: "Distance from 1 to 0" },
        options: [
          { id: "1", en: "1" },
          { id: "4", en: "4" },
          { id: "Tidak bisa dicapai", en: "Cannot be reached" },
        ],
      },
      {
        prompt: { id: "Jarak dari 0 ke 1", en: "Distance from 0 to 1" },
        options: [
          { id: "1", en: "1" },
          { id: "Tidak bisa dicapai", en: "Cannot be reached" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "Ada edge langsung 1 -> 0, jadi jaraknya 1. Arah sebaliknya tidak boleh memakai edge itu dan harus lewat 0, 2, 3, 4, 1, yaitu 4 edge. Pada graph berarah jarak bolak-balik bisa berbeda.",
      en: "There is a direct edge 1 -> 0, so that distance is 1. The other way cannot use that edge and has to go 0, 2, 3, 4, 1, which is 4 edges. In a directed graph the two distances can differ.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "go-bfs-2-number-puzzle",
    prompt: {
      id: "Mulai dari angka 1. Satu langkah adalah tambah 1 atau kali 2. Berapa langkah paling sedikit untuk sampai ke 13? Anggap tiap angka sebagai vertex dan tiap langkah sebagai edge.",
      en: "Start at the number 1. One step is either add 1 or multiply by 2. What is the fewest number of steps to reach 13? Treat every number as a vertex and every step as an edge.",
    },
    choices: [
      {
        prompt: { id: "Jumlah langkah paling sedikit", en: "Fewest number of steps" },
        options: [
          { id: "8", en: "8" },
          { id: "5", en: "5" },
          { id: "12", en: "12" },
        ],
      },
      {
        prompt: { id: "Jalur yang terpendek", en: "The shortest path" },
        options: [
          { id: "1, 2, 4, 8, 9, ..., 13", en: "1, 2, 4, 8, 9, ..., 13" },
          { id: "1, 3, 6, 12, 13", en: "1, 3, 6, 12, 13" },
          { id: "1, 2, 3, 6, 12, 13", en: "1, 2, 3, 6, 12, 13" },
        ],
      },
    ],
    explanation: {
      id: "BFS memeriksa semua angka yang berjarak 1 langkah, lalu 2, dan seterusnya, sehingga menemukan 1, 2, 3, 6, 12, 13 dengan 5 langkah. Mengalikan sedini mungkin (1, 2, 4, 8, 9, ..., 13) butuh 8 langkah. Pilihan kedua memakai lompatan 1 ke 3, yang bukan satu langkah.",
      en: "BFS checks every number 1 step away, then 2, and so on, so it finds 1, 2, 3, 6, 12, 13 with 5 steps. Multiplying as early as possible (1, 2, 4, 8, 9, ..., 13) takes 8 steps. The second option jumps from 1 to 3, which is not one step.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "go-bfs-2-fix-path",
    prompt: {
      id: "shortestPath(graph, start, goal) harus mengembalikan jalur terpendek dari start ke goal, termasuk keduanya, dengan neighbor diperiksa sesuai urutan daftar. Jika goal tidak bisa dicapai, hasilnya kosong. Graph punya paling banyak 100 vertex. Kode ini salah, perbaiki.",
      en: "shortestPath(graph, start, goal) should return the shortest path from start to goal, including both, with neighbors checked in list order. If goal cannot be reached, the result is empty. The graph has at most 100 vertices. This code is wrong, fix it.",
    },
    starter: `func shortestPath(graph [][]int, start int, goal int) []int {
	parent := make([]int, len(graph))
	for i := range len(graph) {
		parent[i] = -1
	}
	seen := make([]bool, len(graph))
	seen[start] = true
	queue := []int{start}
	for head := 0; head < len(queue); head++ {
		for _, v := range graph[queue[head]] {
			if !seen[v] {
				seen[v] = true
				parent[v] = queue[head]
				queue = append(queue, v)
			}
		}
	}
	path := []int{}
	for v := goal; v != start && v != -1; v = parent[v] {
		path = append([]int{v}, path...)
	}
	return path
}`,
    solution: `func shortestPath(graph [][]int, start int, goal int) []int {
	parent := make([]int, len(graph))
	for i := range len(graph) {
		parent[i] = -1
	}
	seen := make([]bool, len(graph))
	seen[start] = true
	queue := []int{start}
	for head := 0; head < len(queue); head++ {
		for _, v := range graph[queue[head]] {
			if !seen[v] {
				seen[v] = true
				parent[v] = queue[head]
				queue = append(queue, v)
			}
		}
	}
	path := []int{}
	if !seen[goal] {
		return path
	}
	for v := goal; v != -1; v = parent[v] {
		path = append([]int{v}, path...)
	}
	return path
}`,
    explanation: {
      id: "Loop yang berhenti di start tidak pernah memasukkan start ke jalur. Ikuti parent sampai -1. Tetapi parent milik tujuan yang tidak ditemukan juga -1, jadi periksa dulu apakah goal pernah ditemukan.",
      en: "A loop that stops at start never adds start to the path. Follow parent until -1. But a goal that was never found also has parent -1, so first check whether goal was found.",
    },
    task: {
      type: "code",
      tests: [
        { call: "shortestPath([][]int{{1}, {2}, {}}, 0, 2)", expected: "[]int{0, 1, 2}" },
        { call: "shortestPath([][]int{{2, 1}, {3}, {3}, {}}, 0, 3)", expected: "[]int{0, 2, 3}" },
        { call: "shortestPath([][]int{{}}, 0, 0)", expected: "[]int{0}", hidden: true },
        { call: "shortestPath([][]int{{1}, {}, {}}, 0, 2)", expected: "[]int{}", hidden: true },
        { call: "shortestPath([][]int{{1}, {0}, {1}}, 2, 0)", expected: "[]int{2, 1, 0}", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-2-count-at-distance",
    prompt: {
      id: "graph adalah adjacency list tanpa bobot dengan paling banyak 100 vertex, boleh berarah. Tulis countAtDistance(graph, start, k) yang mengembalikan banyaknya vertex yang jarak terpendeknya dari start tepat k edge. Jarak start ke dirinya sendiri adalah 0, dan k tidak negatif.",
      en: "graph is an unweighted adjacency list with at most 100 vertices and may be directed. Write countAtDistance(graph, start, k), which returns how many vertices have a shortest distance of exactly k edges from start. The distance from start to itself is 0, and k is not negative.",
    },
    starter: `func countAtDistance(graph [][]int, start int, k int) int {
	return 0
}`,
    solution: `func countAtDistance(graph [][]int, start int, k int) int {
	dist := make([]int, len(graph))
	for i := range len(graph) {
		dist[i] = -1
	}
	dist[start] = 0
	queue := []int{start}
	count := 0
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		if dist[u] == k {
			count++
		}
		for _, v := range graph[u] {
			if dist[v] == -1 {
				dist[v] = dist[u] + 1
				queue = append(queue, v)
			}
		}
	}
	return count
}`,
    explanation: {
      id: "Hitung vertex yang dist-nya sama dengan k. Jarak diisi sekali, yaitu saat pertama ditemukan, sehingga vertex yang juga bisa dicapai lewat jalur lebih panjang tidak dihitung pada jarak yang panjang itu.",
      en: "Count the vertices whose dist equals k. A distance is set once, when the vertex is first found, so a vertex that can also be reached by a longer route is not counted at that longer distance.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countAtDistance([][]int{{1, 2}, {3}, {3}, {}}, 0, 1)", expected: "2" },
        { call: "countAtDistance([][]int{{1, 2}, {2}, {}}, 0, 2)", expected: "0" },
        { call: "countAtDistance([][]int{{1, 2}, {3}, {4}, {}, {}}, 0, 2)", expected: "2", hidden: true },
        { call: "countAtDistance([][]int{{}}, 0, 0)", expected: "1", hidden: true },
        { call: "countAtDistance([][]int{{1}, {2}, {0}}, 1, 2)", expected: "1", hidden: true },
        { call: "countAtDistance([][]int{{1}, {}}, 0, 5)", expected: "0", hidden: true },
      ],
    },
  },
];

export const bfs2: LevelContent = {
  lesson: {
    level: "bfs-2",
    sections: [
      {
        title: { id: "Langkah paling sedikit", en: "The fewest steps" },
        body: {
          id: "Bayangkan kamu naik kereta dan ingin melewati stasiun sesedikit mungkin. Kamu cek semua stasiun yang berjarak satu pemberhentian, lalu dua, lalu tiga. Saat tujuan muncul pertama kali, tidak mungkin ada jalur yang lebih pendek.\n\nBFS memproses vertex berurutan menurut jarak. Karena itu pada graph tanpa bobot, BFS memberi jarak terpendek dalam jumlah edge.",
          en: "Imagine you ride a train and want to pass as few stations as possible. You check every station one stop away, then two, then three. When your destination first appears, no shorter route can exist.\n\nBFS processes vertices in order of distance. So on an unweighted graph, BFS gives the shortest distance counted in edges.",
        },
      },
      {
        title: { id: "Menyimpan jarak dan parent", en: "Keeping distance and parent" },
        body: {
          id: "Slice `dist` menyimpan jarak dan sekaligus menjadi catatan visited: -1 berarti belum ditemukan. Slice `parent` menyimpan dari mana vertex pertama kali ditemukan.\n\nDi program ini, 3 ditemukan dari 1, sehingga `parent[3]` = 1 dan `dist[3]` = 2. Untuk membaca jalur, mulai dari tujuan dan ikuti `parent` sampai -1. `append([]int{v}, path...)` menaruh setiap vertex di depan, sehingga hasilnya langsung urut: 0, 1, 3.\n\nJalur 0, 2, 3 sama pendeknya. Yang terpilih bergantung pada urutan neighbor.",
          en: "The slice `dist` keeps distances and also serves as the visited record: -1 means not found yet. The slice `parent` keeps where a vertex was first found from.\n\nIn this program, 3 is found from 1, so `parent[3]` = 1 and `dist[3]` = 2. To read the path, start at the goal and follow `parent` until -1. `append([]int{v}, path...)` puts each vertex at the front, so the result is already in order: 0, 1, 3.\n\nThe path 0, 2, 3 is just as short. Which one is picked depends on neighbor order.",
        },
        code: `package main

import "fmt"

func main() {
	graph := [][]int{{1, 2}, {3}, {3}, {}}
	dist := []int{0, -1, -1, -1}
	parent := []int{-1, -1, -1, -1}
	queue := []int{0}
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		for _, v := range graph[u] {
			if dist[v] == -1 {
				dist[v] = dist[u] + 1
				parent[v] = u
				queue = append(queue, v)
			}
		}
	}
	path := []int{}
	for v := 3; v != -1; v = parent[v] {
		path = append([]int{v}, path...)
	}
	fmt.Println(dist[3], path)
}`,
      },
      {
        title: { id: "Grid juga graph", en: "A grid is a graph too" },
        body: {
          id: "Pada grid, setiap sel adalah vertex, dan sel bebas yang bersebelahan dihubungkan edge. Kamu tidak perlu membangun adjacency list. Cukup hitung empat arah dari sel saat ini.\n\nUntuk setiap arah, periksa tiga hal: masih di dalam grid, bukan tembok, dan belum dikunjungi. Cek batas dulu, misalnya `r >= 0 && r < rows`, karena `&&` berhenti begitu satu syarat bernilai `false`. Simpan sel yang sudah dikunjungi di `[][]bool` bernama `seen`. Waktunya sebanding dengan jumlah sel.",
          en: "In a grid, every cell is a vertex, and neighboring open cells are linked by edges. You do not need to build an adjacency list. Just work out the four directions from the current cell.\n\nFor each direction, check three things: still inside the grid, not a wall and not visited. Check the bounds first, for example `r >= 0 && r < rows`, because `&&` stops as soon as one condition is `false`. Keep visited cells in a `[][]bool` called `seen`. The time is in proportion to the number of cells.",
        },
      },
      {
        title: { id: "Kapan tidak berlaku", en: "When it does not apply" },
        body: {
          id: "BFS menghitung edge, bukan bobot. Kalau satu jalan panjangnya 10 dan dua jalan lain totalnya 3, BFS tetap memilih yang satu jalan. Untuk bobot yang berbeda kamu butuh algoritma lain, yang akan dipelajari nanti.\n\nKesalahan lain: tidak menangani tujuan yang tidak tercapai, dan lupa bahwa jarak ke diri sendiri adalah 0. Pada graph berarah, jalur hanya boleh mengikuti arah edge.\n\nBiaya BFS tetap O(V + E) dengan memori O(V).\n\nSaat menulis BFS untuk jarak, tentukan dulu tiga hal. Apa satu vertex itu? Bisa nomor, sel pada grid, atau keadaan lain. Ke mana saja kamu bisa pindah dalam satu langkah? Kapan pencarian boleh berhenti?\n\nBerhenti saat tujuan ditemukan menghemat kerja, tetapi worst case tetap harus memeriksa semua vertex yang tercapai. Uji juga kasus awal sama dengan tujuan, tujuan yang tertutup tembok, dan dua jalur yang sama panjang.",
          en: "BFS counts edges, not weights. If one road is 10 long and two other roads add up to 3, BFS still picks the single road. For differing weights you need another algorithm, which comes later.\n\nOther mistakes: not handling a goal that cannot be reached, and forgetting that the distance to itself is 0. In a directed graph, a path may only follow edge directions.\n\nThe cost of BFS stays O(V + E) with O(V) memory.\n\nWhen you write a BFS for distances, decide three things first. What is one vertex? It can be a number, a grid cell or some other state. Where can you move in one step? When may the search stop?\n\nStopping when the goal is found saves work, but the worst case still has to check every reachable vertex. Also test a start equal to the goal, a goal closed off by walls and two paths of the same length.",
        },
      },
    ],
  },
  questions,
};

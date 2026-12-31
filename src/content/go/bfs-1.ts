import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bfs-1" };
const rules = {
  id: "graph[u] adalah daftar neighbor u. Neighbor diperiksa sesuai urutan di daftar.",
  en: "graph[u] is the neighbor list of u. Neighbors are checked in the order of the list.",
};

const questions: Question[] = [
  {
    ...base,
    id: "go-bfs-1-queue-trace",
    prompt: {
      id: `${rules.id} Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].`,
      en: `${rules.en} Fill in the variables right after the given line has run. Write a slice like [1 2].`,
    },
    explanation: {
      id: "queue[0] mengambil dari depan queue. Vertex 3 dan 1 masuk saat 0 diproses, dengan urutan itu, lalu 2 masuk saat 3 diproses. Saat 1 diproses, seen[2] sudah true sehingga 2 tidak masuk dua kali.",
      en: "queue[0] takes from the front of the queue. Vertices 3 and 1 enter while 0 is processed, in that order, then 2 enters while 3 is processed. When 1 is processed, seen[2] is already true, so 2 does not enter twice.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{3, 1}, {2}, {}, {2}}
	seen := make([]bool, 4)
	seen[0] = true
	queue := []int{0}
	order := []int{}
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		for _, v := range graph[u] {
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
		order = append(order, u)
	}
	fmt.Println(order)
}`,
      checkpoints: [
        { line: 20, visit: 1, variables: ["u", "order"] },
        { line: 20, visit: 2, variables: ["u", "order"] },
        { line: 20, visit: 3, variables: ["u", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-1-order",
    prompt: {
      id: "BFS mulai dari vertex 0 pada graph ini. Neighbor diperiksa sesuai urutan di daftar.",
      en: "BFS starts at vertex 0 on this graph. Neighbors are checked in the order of the list.",
    },
    code: `package main

var graph = [][]int{
	{4, 2}, // 0
	{2},    // 1
	{0, 1}, // 2
	{4},    // 3
	{0, 3}, // 4
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Urutan vertex diproses", en: "Order in which vertices are processed" },
        options: [
          { id: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" },
          { id: "0, 4, 3, 2, 1", en: "0, 4, 3, 2, 1" },
          { id: "0, 4, 2, 3, 1", en: "0, 4, 2, 3, 1" },
        ],
      },
    ],
    explanation: {
      id: "Daftar 0 adalah {4, 2}, jadi 4 masuk queue sebelum 2. Karena 4 diproses lebih dulu, neighbornya 3 masuk sebelum 1. Urutan 0, 4, 3, 2, 1 adalah urutan DFS rekursif, yang masuk terus ke dalam.",
      en: "The list of 0 is {4, 2}, so 4 enters the queue before 2. Because 4 is processed first, its neighbor 3 enters before 1. The order 0, 4, 3, 2, 1 is the order of a recursive DFS, which keeps going deeper.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "go-bfs-1-bfs-order",
    prompt: {
      id: `${rules.id} Tulis bfsOrder(graph, start) yang mengembalikan slice vertex yang bisa dicapai dari start, dalam urutan BFS. Setiap vertex muncul sekali. Graph punya paling banyak 100 vertex, boleh punya cycle, dan start selalu ada.`,
      en: `${rules.en} Write bfsOrder(graph, start), which returns a slice of the vertices reachable from start in BFS order. Every vertex appears once. The graph has at most 100 vertices, may have cycles, and start always exists.`,
    },
    starter: `func bfsOrder(graph [][]int, start int) []int {
	return nil
}`,
    solution: `func bfsOrder(graph [][]int, start int) []int {
	seen := make([]bool, len(graph))
	seen[start] = true
	queue := []int{start}
	order := []int{}
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		order = append(order, u)
		for _, v := range graph[u] {
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
	}
	return order
}`,
    explanation: {
      id: "Tandai vertex saat ia masuk queue, bukan saat diproses. Kalau tidak, vertex dengan dua pendahulu bisa masuk dua kali. Urutan hasil adalah urutan vertex keluar dari queue.",
      en: "Mark a vertex when it enters the queue, not when it is processed. Otherwise a vertex with two predecessors can enter twice. The result is the order in which vertices leave the queue.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bfsOrder([][]int{{1, 2}, {0, 3}, {0, 3}, {1, 2}}, 0)", expected: "[]int{0, 1, 2, 3}" },
        { call: "bfsOrder([][]int{{1}, {2}, {0}}, 1)", expected: "[]int{1, 2, 0}" },
        { call: "bfsOrder([][]int{{}}, 0)", expected: "[]int{0}", hidden: true },
        { call: "bfsOrder([][]int{{1}, {0}, {3}, {2}}, 2)", expected: "[]int{2, 3}", hidden: true },
        { call: "bfsOrder([][]int{{3, 1}, {2}, {}, {2}}, 0)", expected: "[]int{0, 3, 1, 2}", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-1-levels-output",
    prompt: {
      id: "Program ini memproses graph level demi level. Tulis semua output program, satu baris per fmt.Println().",
      en: "This program processes a graph level by level. Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Setiap putaran for mengolah tepat satu level. Level 0 berisi 4, level 1 berisi 2 dan 5, level 2 berisi 0 dan 3, lalu level 3 berisi 1. Vertex 3 hanya dicatat sekali walaupun dicapai dari 2 dan 5.",
      en: "Each turn of the for loop handles exactly one level. Level 0 holds 4, level 1 holds 2 and 5, level 2 holds 0 and 3, and level 3 holds 1. Vertex 3 is recorded once even though both 2 and 5 reach it.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{1}, {}, {0, 3}, {1}, {2, 5}, {3}}
	seen := make([]bool, 6)
	seen[4] = true
	level := []int{4}
	for len(level) > 0 {
		fmt.Println(level)
		following := []int{}
		for _, u := range level {
			for _, v := range graph[u] {
				if !seen[v] {
					seen[v] = true
					following = append(following, v)
				}
			}
		}
		level = following
	}
}`,
    },
  },
  {
    ...base,
    id: "go-bfs-1-path-cost",
    prompt: {
      id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the fmt.Println() calls when work(n) is called once, for n ≥ 1. How many are there for n = 9, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Graph ini berupa satu rantai dengan n - 1 edge tidak berarah. Setiap list neighbor dibaca sekali, sehingga setiap edge diperiksa dari kedua ujungnya: 2n - 2, atau 16 untuk n = 9. BFS membaca tiap list sekali saja.",
      en: "The graph is one chain with n - 1 undirected edges. Every neighbor list is read once, so each edge is checked from both ends: 2n - 2, or 16 for n = 9. BFS reads each list only once.",
    },
    task: {
      type: "complexity",
      code: `func work(n int) {
	graph := make([][]int, n)
	for i := 1; i < n; i++ {
		graph[i-1] = append(graph[i-1], i)
		graph[i] = append(graph[i], i-1)
	}
	seen := make([]bool, n)
	seen[0] = true
	queue := []int{0}
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		for _, v := range graph[u] {
			fmt.Println(v)
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
	}
}`,
      call: "work(n)",
      n: 9,
      formula: "2n-2",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "go-bfs-1-level-groups",
    prompt: {
      id: `${rules.id} Tulis levelGroups(graph, start) yang mengembalikan slice berisi level: elemen pertama berisi start saja, berikutnya vertex berjarak satu edge, lalu dua edge, dan seterusnya. Di dalam satu level, vertex diurutkan sesuai saat ditemukan BFS. Vertex yang tidak bisa dicapai tidak ikut. Graph punya paling banyak 100 vertex dan start selalu ada.`,
      en: `${rules.en} Write levelGroups(graph, start), which returns a slice of levels: first a level holding only start, then the vertices one edge away, then two edges away, and so on. Inside a level, vertices are in the order BFS finds them. Unreachable vertices are left out. The graph has at most 100 vertices and start always exists.`,
    },
    starter: `func levelGroups(graph [][]int, start int) [][]int {
	return nil
}`,
    solution: `func levelGroups(graph [][]int, start int) [][]int {
	seen := make([]bool, len(graph))
	seen[start] = true
	levels := [][]int{}
	level := []int{start}
	for len(level) > 0 {
		levels = append(levels, level)
		following := []int{}
		for _, u := range level {
			for _, v := range graph[u] {
				if !seen[v] {
					seen[v] = true
					following = append(following, v)
				}
			}
		}
		level = following
	}
	return levels
}`,
    explanation: {
      id: "Kumpulkan neighbor baru ke slice following, lalu jadikan following sebagai level berikutnya. Cara lain adalah mencatat panjang queue di awal setiap level. Tanpa batas seperti itu, level akan tercampur.",
      en: "Collect new neighbors into a slice following, then make it the next level. Another way is to note the queue length at the start of each level. Without such a border the levels get mixed.",
    },
    task: {
      type: "code",
      tests: [
        { call: "levelGroups([][]int{{1, 2}, {3}, {3}, {}}, 0)", expected: "[][]int{{0}, {1, 2}, {3}}" },
        { call: "levelGroups([][]int{{1}, {0}}, 1)", expected: "[][]int{{1}, {0}}" },
        { call: "levelGroups([][]int{{}}, 0)", expected: "[][]int{{0}}", hidden: true },
        { call: "levelGroups([][]int{{2, 1}, {}, {3}, {}, {}}, 0)", expected: "[][]int{{0}, {2, 1}, {3}}", hidden: true },
        { call: "levelGroups([][]int{{1}, {2}, {0}}, 2)", expected: "[][]int{{2}, {0}, {1}}", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-1-late-mark",
    prompt: {
      id: "BFS ini baru menandai vertex saat ia keluar dari queue. Tulis semua output program, satu baris per fmt.Println().",
      en: "This BFS marks a vertex only when it leaves the queue. Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [3, 3],
      (int) => [int(3, 8), int(2, 5)],
      ([k, s]) => ({
        explanation: {
          id: `Vertex 0 punya ${k} neighbor, dan masing-masing menunjuk ke ${s} vertex yang sama di level 2. Vertex level 2 belum ditandai selama level 1 diproses, jadi tiap vertex itu masuk ${k} kali. Total yang masuk queue 1 + ${k} + ${k * s} = ${1 + k + k * s}, padahal vertex berbeda hanya ${1 + k + s}. Tandai saat masuk queue agar tidak terjadi.`,
          en: `Vertex 0 has ${k} neighbors, and each of them points at the same vertices on level 2 (${s} of them). A level 2 vertex is still unmarked while level 1 is processed, so each one enters ${k} times. In total 1 + ${k} + ${k * s} = ${1 + k + k * s} entries go into the queue, while there are only ${1 + k + s} different vertices. Mark on entry to avoid this.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	k := ${k}
	s := ${s}
	graph := make([][]int, 1+k+s)
	for i := 1; i <= k; i++ {
		graph[0] = append(graph[0], i)
		for j := 1; j <= s; j++ {
			graph[i] = append(graph[i], k+j)
		}
	}
	seen := map[int]bool{}
	queue := []int{0}
	for head := 0; head < len(queue); head++ {
		seen[queue[head]] = true
		for _, v := range graph[queue[head]] {
			if !seen[v] {
				queue = append(queue, v)
			}
		}
	}
	fmt.Println(len(queue))
	fmt.Println(len(seen))
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bfs-1-chain-middle",
    prompt: {
      id: "Graph ini berupa rantai tidak berarah 0, 1, 2, dan seterusnya, dan BFS mulai dari tengahnya. Tulis output program.",
      en: "This graph is an undirected chain 0, 1, 2 and so on, and BFS starts in its middle. Write the output of the program.",
    },
    ...varying(
      [9, 3],
      (int) => {
        const n = int(5, 10);
        return [n, int(2, n - 2)];
      },
      ([n, s]) => ({
        explanation: {
          id: `Daftar neighbor vertex di tengah rantai berisi vertex kiri lalu vertex kanan, jadi level 1 berisi ${s - 1} lalu ${s + 1}. BFS terus bergantian ke dua sisi selama keduanya masih punya vertex. Ia tidak menghabiskan satu sisi dulu.`,
          en: `The neighbor list of a vertex inside the chain holds the left vertex and then the right one, so level 1 is ${s - 1} then ${s + 1}. BFS keeps taking turns between the two sides while both still have vertices. It does not finish one side first.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	n := ${n}
	graph := make([][]int, n)
	for i := 1; i < n; i++ {
		graph[i-1] = append(graph[i-1], i)
		graph[i] = append(graph[i], i-1)
	}
	seen := make([]bool, n)
	seen[${s}] = true
	queue := []int{${s}}
	for head := 0; head < len(queue); head++ {
		for _, v := range graph[queue[head]] {
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
	}
	fmt.Println(queue)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bfs-1-waiting",
    prompt: {
      id: "Setelah memproses sebuah vertex, program mencetak vertex itu dan banyaknya vertex yang masih menunggu di queue. Tulis semua output program, satu baris per fmt.Println().",
      en: "After processing a vertex, the program prints it and the number of vertices still waiting in the queue. Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "len(queue) setelah vertex depan dibuang dan neighbornya ditambahkan adalah banyaknya yang masih antre. Saat 3 diproses, 1 masih menunggu, lalu 4 dan 5 bergabung di belakangnya. Karena itu angkanya naik menjadi 3.",
      en: "len(queue) after the front vertex is removed and its neighbors are added is the number still in line. When 3 is processed, 1 is still waiting, and 4 and 5 join behind it. That is why the number rises to 3.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{3, 1}, {2}, {}, {4, 5}, {6}, {}, {}}
	seen := make([]bool, 7)
	seen[0] = true
	queue := []int{0}
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		for _, v := range graph[u] {
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
		fmt.Println(u, len(queue))
	}
}`,
    },
  },
  {
    ...base,
    id: "go-bfs-1-number-graph",
    prompt: {
      id: "Graph ini tidak disimpan: neighbor dari angka u adalah u + s lalu u * 2. Loop hanya memproses 4 vertex pertama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
      en: "This graph is not stored: the neighbors of a number u are u + s and then u * 2. The loop processes only the first 4 vertices. Fill in the variables right after the given line has run. Write a slice like [1 2].",
    },
    ...varying(
      [4],
      (int) => [int(2, 30)],
      ([s]) => ({
        explanation: {
          id: `Vertex bisa berupa angka apa saja, dan neighbornya dihitung saat diperlukan. Dari ${s}, kedua langkah sama-sama menghasilkan ${2 * s}, jadi ia masuk sekali. Dari ${3 * s}, angka ${4 * s} sudah ada di seen dan hanya ${6 * s} yang masuk.`,
          en: `A vertex can be any number, and its neighbors are worked out when needed. From ${s}, both moves give ${2 * s}, so it enters once. From ${3 * s}, the number ${4 * s} is already in seen and only ${6 * s} enters.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

func main() {
	s := ${s}
	seen := map[int]bool{s: true}
	queue := []int{s}
	for head := range 4 {
		u := queue[head]
		for _, v := range []int{u + s, u * 2} {
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
		fmt.Println(u)
	}
}`,
          checkpoints: [
            { line: 17, visit: 2, variables: ["u", "queue"] },
            { line: 17, visit: 3, variables: ["u", "queue"] },
            { line: 17, visit: 4, variables: ["u", "queue"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bfs-1-level-size",
    prompt: {
      id: "Program ini mencatat ukuran level sebelum memprosesnya. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
      en: "This program notes the size of a level before processing it. Fill in the variables right after the given line has run. Write a slice like [1 2].",
    },
    explanation: {
      id: "size dihitung sekali di awal level, sehingga vertex yang ditambahkan selama level itu tidak ikut diproses sekarang. Setiap putaran loop luar menghabiskan tepat satu level, dan head bertambah sebanyak size.",
      en: "size is computed once at the start of a level, so vertices added during that level are not processed yet. Every turn of the outer loop uses up exactly one level, and head grows by size.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{1, 3}, {2}, {4}, {2, 5}, {}, {4}}
	seen := make([]bool, 6)
	seen[0] = true
	queue := []int{0}
	head := 0
	for head < len(queue) {
		size := len(queue) - head
		for i := 0; i < size; i++ {
			for _, v := range graph[queue[head]] {
				if !seen[v] {
					seen[v] = true
					queue = append(queue, v)
				}
			}
			head++
		}
		fmt.Println(size)
	}
}`,
      checkpoints: [
        { line: 22, visit: 1, variables: ["size", "head", "queue"] },
        { line: 22, visit: 2, variables: ["size", "head", "queue"] },
        { line: 22, visit: 3, variables: ["size", "head", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-1-stack-swap",
    prompt: {
      id: "Program ini mirip BFS, tetapi mengambil vertex dari belakang slice.",
      en: "This program looks like BFS, but takes vertices from the back of the slice.",
    },
    code: `package main

import "fmt"

func main() {
	graph := [][]int{{4, 2}, {}, {1}, {}, {3}}
	seen := make([]bool, 5)
	seen[0] = true
	todo := []int{0}
	for len(todo) > 0 {
		u := todo[len(todo)-1]
		todo = todo[:len(todo)-1]
		fmt.Println(u)
		for _, v := range graph[u] {
			if !seen[v] {
				seen[v] = true
				todo = append(todo, v)
			}
		}
	}
}`,
    choices: [
      {
        prompt: { id: "Urutan yang dicetak", en: "The order printed" },
        options: [
          { id: "0, 4, 2, 3, 1", en: "0, 4, 2, 3, 1" },
          { id: "0, 2, 1, 4, 3", en: "0, 2, 1, 4, 3" },
          { id: "0, 4, 3, 2, 1", en: "0, 4, 3, 2, 1" },
        ],
      },
    ],
    explanation: {
      id: "Mengambil dari belakang membuat slice menjadi stack: yang terakhir ditemukan diproses lebih dulu. Setelah 0, vertex 2 diambil sebelum 4, lalu langsung turun ke 1. Urutannya tidak lagi level demi level, karena itu BFS harus memakai queue.",
      en: "Taking from the back turns the slice into a stack: what was found last is processed first. After 0, vertex 2 is taken before 4, and then it goes straight down to 1. The order is no longer level by level, which is why BFS needs a queue.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "go-bfs-1-level-of",
    prompt: {
      id: "Graph ini berarah. BFS mulai dari vertex 0.",
      en: "This graph is directed. BFS starts at vertex 0.",
    },
    code: `package main

var graph = [][]int{
	{3, 4}, // 0
	{4},    // 1
	{0},    // 2
	{1},    // 3
	{2},    // 4
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Level vertex 2", en: "The level of vertex 2" },
        options: [
          { id: "4", en: "4" },
          { id: "2", en: "2" },
          { id: "1", en: "1" },
        ],
      },
      {
        prompt: { id: "Vertex di level 2", en: "The vertices on level 2" },
        options: [
          { id: "1 dan 4", en: "1 and 4" },
          { id: "Hanya 1", en: "Only 1" },
          { id: "1 dan 2", en: "1 and 2" },
        ],
      },
    ],
    explanation: {
      id: "Level adalah jumlah edge paling sedikit. Ada edge langsung 0 -> 4, jadi 4 di level 1 dan 2 di level 2, walaupun jalur 0, 3, 1, 4, 2 lebih panjang. Vertex 1 juga di level 2, lewat 3.",
      en: "A level is the fewest number of edges. There is a direct edge 0 -> 4, so 4 is on level 1 and 2 on level 2, although the route 0, 3, 1, 4, 2 is longer. Vertex 1 is on level 2 too, through 3.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "go-bfs-1-fix-start-mark",
    prompt: {
      id: "countReachable(graph, start) harus mengembalikan banyaknya vertex yang bisa dicapai dari start, termasuk start. Graph punya paling banyak 100 vertex dan boleh punya cycle. Kode ini salah, perbaiki.",
      en: "countReachable(graph, start) should return the number of vertices reachable from start, including start. The graph has at most 100 vertices and may have cycles. This code is wrong, fix it.",
    },
    starter: `func countReachable(graph [][]int, start int) int {
	seen := make([]bool, len(graph))
	queue := []int{start}
	for head := 0; head < len(queue); head++ {
		for _, v := range graph[queue[head]] {
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
	}
	return len(queue)
}`,
    solution: `func countReachable(graph [][]int, start int) int {
	seen := make([]bool, len(graph))
	seen[start] = true
	queue := []int{start}
	for head := 0; head < len(queue); head++ {
		for _, v := range graph[queue[head]] {
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
	}
	return len(queue)
}`,
    explanation: {
      id: "start sudah ada di queue tetapi belum ditandai. Kalau ada jalan kembali ke start, ia masuk queue untuk kedua kalinya dan terhitung dua kali. Set seen[start] = true sejak awal.",
      en: "start is already in the queue but not marked. When some path leads back to it, it enters the queue a second time and is counted twice. Set seen[start] = true from the beginning.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countReachable([][]int{{1}, {0}}, 0)", expected: "2" },
        { call: "countReachable([][]int{{1}, {2}, {}}, 0)", expected: "3" },
        { call: "countReachable([][]int{{}}, 0)", expected: "1", hidden: true },
        { call: "countReachable([][]int{{0}}, 0)", expected: "1", hidden: true },
        { call: "countReachable([][]int{{1, 2}, {0, 2}, {0, 1}, {}}, 1)", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bfs-1-nearest-target",
    prompt: {
      id: `${rules.id} Tulis nearestTarget(graph, start, targets) yang mengembalikan vertex pertama dalam urutan BFS dari start yang ada di targets. start sendiri juga dihitung. Jika tidak ada target yang bisa dicapai, kembalikan -1. Graph punya paling banyak 100 vertex.`,
      en: `${rules.en} Write nearestTarget(graph, start, targets), which returns the first vertex in BFS order from start that is in targets. start itself counts too. If no target can be reached, return -1. The graph has at most 100 vertices.`,
    },
    starter: `func nearestTarget(graph [][]int, start int, targets []int) int {
	return 0
}`,
    solution: `func nearestTarget(graph [][]int, start int, targets []int) int {
	seen := make([]bool, len(graph))
	seen[start] = true
	queue := []int{start}
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		for _, target := range targets {
			if target == u {
				return u
			}
		}
		for _, v := range graph[u] {
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
	}
	return -1
}`,
    explanation: {
      id: "BFS memproses vertex dari yang terdekat, jadi target pertama yang keluar dari queue adalah yang paling dekat. Urutan isi targets tidak menentukan apa-apa. Pencarian ke dalam bisa lebih dulu menemukan target yang jauh.",
      en: "BFS processes vertices from the nearest one, so the first target to leave the queue is a closest one. The order inside targets decides nothing. A depth first search could find a far target first.",
    },
    task: {
      type: "code",
      tests: [
        { call: "nearestTarget([][]int{{1, 2}, {3}, {}, {}}, 0, []int{3, 2})", expected: "2" },
        { call: "nearestTarget([][]int{{1}, {}, {0}}, 0, []int{2})", expected: "-1" },
        { call: "nearestTarget([][]int{{1}, {0}}, 0, []int{0})", expected: "0", hidden: true },
        { call: "nearestTarget([][]int{{2, 1}, {}, {}}, 0, []int{1, 2})", expected: "2", hidden: true },
        { call: "nearestTarget([][]int{{1}, {2}, {3}, {}}, 0, []int{})", expected: "-1", hidden: true },
      ],
    },
  },
];

export const bfs1: LevelContent = {
  lesson: {
    level: "bfs-1",
    sections: [
      {
        title: { id: "Menyebar lapis demi lapis", en: "Spreading layer by layer" },
        body: {
          id: "Bayangkan batu jatuh ke kolam. Riaknya menyebar berlingkar: yang dekat tersentuh lebih dulu, yang jauh belakangan.\n\nBreadth-First Search, atau BFS, menjelajahi graph seperti itu. Ia mengunjungi vertex awal, lalu semua neighbornya, lalu neighbor dari neighbor itu, dan seterusnya. Setiap lapisan disebut level. Level adalah jumlah edge paling sedikit dari vertex awal.\n\nLevel order pada binary tree adalah BFS yang dimulai dari root.",
          en: "Imagine a stone falling into a pond. The ripples spread in rings: what is near is touched first, what is far comes later.\n\nBreadth-First Search, or BFS, explores a graph like that. It visits the start vertex, then all its neighbors, then the neighbors of those, and so on. Each layer is called a level. A level is the fewest number of edges from the start.\n\nLevel order on a binary tree is BFS started at the root.",
        },
      },
      {
        title: { id: "Queue dan visited", en: "Queue and visited" },
        body: {
          id: "BFS memakai queue, sehingga yang ditemukan lebih dulu juga diproses lebih dulu. Di Go pakai slice: `append` menambah di belakang, `queue[0]` membaca yang terdepan, dan `queue = queue[1:]` membuangnya tanpa menggeser elemen lain.\n\nGraph boleh punya cycle, jadi kita butuh slice `seen := make([]bool, n)`, yang awalnya berisi `false` semua. Tandai vertex saat ia masuk queue. Kalau ditandai saat keluar, vertex yang sama bisa mengantre dua kali.",
          en: "BFS uses a queue, so what is found first is also processed first. In Go use a slice: `append` adds at the back, `queue[0]` reads the front and `queue = queue[1:]` drops it without moving the other elements.\n\nA graph may have cycles, so we need a slice `seen := make([]bool, n)`, which starts out all `false`. Mark a vertex when it enters the queue. If it is marked when it leaves, the same vertex can queue up twice.",
        },
      },
      {
        title: { id: "Trace satu graph", en: "Tracing one graph" },
        body: {
          id: "Mulai dari 0, queue berisi 0. Memproses 0 menambahkan 1 dan 2. Memproses 1 menambahkan 3.\n\nLalu giliran 2. Neighbornya 3 sudah ditandai, jadi dilewati. Memproses 3 tidak menambah apa pun. Saat queue kosong, loop selesai dan program mencetak urutannya: 0, 1, 2, 3.",
          en: "Starting at 0, the queue holds 0. Processing 0 adds 1 and 2. Processing 1 adds 3.\n\nThen it is the turn of 2. Its neighbor 3 is already marked, so it is skipped. Processing 3 adds nothing. When the queue is empty, the loop ends and the program prints the order: 0, 1, 2, 3.",
        },
        code: `package main

import "fmt"

func main() {
	graph := [][]int{{1, 2}, {3}, {3}, {}}
	seen := make([]bool, 4)
	seen[0] = true
	queue := []int{0}
	order := []int{}
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		order = append(order, u)
		for _, v := range graph[u] {
			if !seen[v] {
				seen[v] = true
				queue = append(queue, v)
			}
		}
	}
	fmt.Println(order)
}`,
      },
      {
        title: { id: "Biaya", en: "Cost" },
        body: {
          id: "Setiap vertex yang tercapai masuk queue paling banyak sekali, dan daftar neighbornya dibaca sekali. Waktunya O(V + E), dengan V jumlah vertex dan E jumlah edge. Memori tambahan untuk queue dan `seen` adalah O(V). Membaca `seen[v]` butuh O(1), sedangkan `slices.Contains` pada slice harus memeriksa satu per satu.",
          en: "Every reached vertex enters the queue at most once, and its neighbor list is read once. The time is O(V + E), with V vertices and E edges. The extra memory for the queue and `seen` is O(V). Reading `seen[v]` takes O(1), while `slices.Contains` on a slice checks one item at a time.",
        },
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Lupa menandai vertex awal. Menandai terlalu lambat. Mengambil `queue[len(queue)-1]` sebagai ganti `queue[0]`, yang mengubah queue menjadi stack, sehingga urutannya tidak lagi level demi level. Mengira BFS mencapai semua vertex, padahal hanya yang terhubung dari titik awal. Ingat juga bahwa urutan neighbor menentukan urutan di dalam satu level.\n\nCara berlatih yang baik adalah menulis dua hal di setiap langkah: isi `queue` dan isi `seen`. Dengan begitu terlihat mana yang sudah diproses dan mana yang masih menunggu.\n\nUji kodemu dengan graph berisi satu vertex, graph dengan cycle, dan graph yang punya bagian terpisah. Ketiganya cepat menunjukkan kesalahan pada catatan visited. Kalau sebuah vertex muncul dua kali di hasil, periksa kapan kamu menandainya.",
          en: "Forgetting to mark the start vertex. Marking too late. Taking `queue[len(queue)-1]` instead of `queue[0]`, which turns the queue into a stack, so the order is no longer level by level. Assuming BFS reaches every vertex, while it reaches only those connected from the start. Remember too that neighbor order decides the order inside a level.\n\nA good way to practice is to write two things at every step: the contents of `queue` and of `seen`. That shows what has been processed and what is still waiting.\n\nTest your code with a graph of one vertex, a graph with a cycle and a graph with a separate part. These three quickly expose mistakes in the visited record. If a vertex shows up twice in the result, check when you mark it.",
        },
      },
    ],
  },
  questions,
};

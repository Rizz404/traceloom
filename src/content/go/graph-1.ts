import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "graph-1" };

const questions: Question[] = [
  {
    ...base,
    id: "go-graph-1-build-trace",
    prompt: {
      id: "Edge pada graph ini tidak berarah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
      en: "The edges of this graph are undirected. Fill in the variables right after the given line has run. Write a slice like [1 2].",
    },
    explanation: {
      id: "Setiap edge tidak berarah dicatat dua kali: v masuk ke list u, dan u masuk ke list v. Urutan neighbor mengikuti urutan edge diproses, jadi list vertex 1 adalah [2 0].",
      en: "Every undirected edge is recorded twice: v goes into the list of u, and u goes into the list of v. Neighbor order follows the order in which edges are processed, so the list of vertex 1 is [2 0].",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	edges := [][]int{{1, 2}, {0, 2}, {1, 0}}
	graph := make([][]int, 3)
	for _, edge := range edges {
		u, v := edge[0], edge[1]
		graph[u] = append(graph[u], v)
		graph[v] = append(graph[v], u)
	}
	fmt.Println(graph)
}`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["graph"] },
        { line: 11, visit: 2, variables: ["graph"] },
        { line: 11, visit: 3, variables: ["graph"] },
      ],
    },
  },
  {
    ...base,
    id: "go-graph-1-degrees",
    prompt: {
      id: "Graph berarah dengan vertex 0 sampai 3 punya edge 1 -> 0, 1 -> 2, 2 -> 0, dan 3 -> 2. Out-degree adalah jumlah edge yang keluar, in-degree jumlah edge yang masuk.",
      en: "A directed graph with vertices 0 to 3 has the edges 1 -> 0, 1 -> 2, 2 -> 0 and 3 -> 2. Out-degree is the number of edges leaving, in-degree the number of edges arriving.",
    },
    choices: [
      {
        prompt: { id: "Out-degree vertex 1", en: "Out-degree of vertex 1" },
        options: [
          { id: "0", en: "0" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Vertex dengan in-degree 0", en: "Vertices with in-degree 0" },
        options: [
          { id: "Hanya 0", en: "Only 0" },
          { id: "Hanya 1", en: "Only 1" },
          { id: "1 dan 3", en: "1 and 3" },
        ],
      },
    ],
    explanation: {
      id: "Dari 1 keluar dua edge, ke 0 dan ke 2. Tidak ada edge yang menuju 1 atau 3, jadi keduanya punya in-degree 0. Arah edge penting: 1 -> 0 tidak berarti ada jalan dari 0 ke 1.",
      en: "Two edges leave 1, to 0 and to 2. No edge points at 1 or 3, so both have in-degree 0. Direction matters: 1 -> 0 does not mean there is a way from 0 to 1.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "go-graph-1-build",
    prompt: {
      id: "Tulis buildGraph(n, edges) yang mengembalikan adjacency list ([][]int) untuk graph tidak berarah dengan vertex 0 sampai n - 1, dengan n paling banyak 100. Setiap edge {u, v} menambahkan v ke list u, lalu u ke list v, sesuai urutan edges. Tidak ada edge ganda atau edge dari vertex ke dirinya sendiri. Vertex tanpa edge tetap punya list kosong.",
      en: "Write buildGraph(n, edges), which returns the adjacency list ([][]int) of an undirected graph with vertices 0 to n - 1, with n at most 100. Each edge {u, v} adds v to the list of u, then u to the list of v, in the order of edges. There are no repeated edges and no edge from a vertex to itself. A vertex without edges still has an empty list.",
    },
    starter: `func buildGraph(n int, edges [][]int) [][]int {
	return nil
}`,
    solution: `func buildGraph(n int, edges [][]int) [][]int {
	graph := make([][]int, n)
	for _, edge := range edges {
		graph[edge[0]] = append(graph[edge[0]], edge[1])
		graph[edge[1]] = append(graph[edge[1]], edge[0])
	}
	return graph
}`,
    explanation: {
      id: "make([][]int, n) membuat n slice kosong yang terpisah, baru isi dari edges. append ke slice yang masih nil itu aman. Simpan hasil append kembali ke graph[u], kalau tidak edge-nya hilang. Kalau list hanya dibuat saat vertex muncul di edge, vertex yang terpisah akan hilang.",
      en: "make([][]int, n) creates n separate empty slices, then fill them from edges. append on a slice that is still nil is safe. Store the result of append back into graph[u], or the edge is lost. If a list is made only when a vertex shows up in an edge, an isolated vertex goes missing.",
    },
    task: {
      type: "code",
      tests: [
        { call: "buildGraph(3, [][]int{{0, 1}, {1, 2}})", expected: "[][]int{{1}, {0, 2}, {1}}" },
        { call: "buildGraph(2, [][]int{})", expected: "[][]int{{}, {}}" },
        { call: "buildGraph(0, [][]int{})", expected: "[]int{}", hidden: true },
        { call: "buildGraph(4, [][]int{{3, 1}, {3, 0}})", expected: "[][]int{{3}, {3}, {}, {1, 0}}", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-graph-1-matrix",
    prompt: {
      id: "Graph ini berarah, dan matrix[u][v] bernilai 1 jika ada edge u -> v. Tulis semua output program, satu baris per fmt.Println().",
      en: "This graph is directed, and matrix[u][v] is 1 when there is an edge u -> v. Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "var matrix [3][3]int berisi 0 semua. Edge berarah hanya mengisi satu sel, jadi matrix[1][0] adalah 1 tetapi matrix[0][1] tetap 0. Baris 2 mencatat edge ke 0 dan ke 1, sedangkan baris 0 hanya mencatat edge 0 -> 2.",
      en: "var matrix [3][3]int is filled with 0. A directed edge fills only one cell, so matrix[1][0] is 1 while matrix[0][1] stays 0. Row 2 records the edges to 0 and to 1, and row 0 records only the edge 0 -> 2.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	var matrix [3][3]int
	edges := [][]int{{1, 0}, {0, 2}, {2, 0}, {2, 1}}
	for _, edge := range edges {
		matrix[edge[0]][edge[1]] = 1
	}
	fmt.Println(matrix[1][0], matrix[0][1])
	fmt.Println(matrix[2])
	fmt.Println(matrix[0])
}`,
    },
  },
  {
    ...base,
    id: "go-graph-1-complete",
    prompt: {
      id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap vertex terhubung ke n - 1 vertex lain, jadi list neighbor berisi n(n - 1) entri, dan 56 untuk n = 8. Jumlah edge tidak berarahnya hanya setengahnya, karena tiap edge tercatat dua kali.",
      en: "Every vertex is linked to the other n - 1, so the neighbor lists hold n(n - 1) entries, 56 for n = 8. The number of undirected edges is only half of that, because each edge is recorded twice.",
    },
    task: {
      type: "complexity",
      code: `func work(n int) {
	graph := make([][]int, n)
	for u := range n {
		for v := range n {
			if u != v {
				graph[u] = append(graph[u], v)
			}
		}
	}
	for _, neighbors := range graph {
		for _, v := range neighbors {
			fmt.Println(v)
		}
	}
}`,
      call: "work(n)",
      n: 8,
      formula: "n(n-1)",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "go-graph-1-in-degrees",
    prompt: {
      id: "Edge {u, v} berarah dari u ke v, dengan vertex 0 sampai n - 1 dan n paling banyak 100. Tulis inDegrees(n, edges) yang mengembalikan slice sepanjang n, berisi jumlah edge yang masuk ke setiap vertex.",
      en: "An edge {u, v} points from u to v, with vertices 0 to n - 1 and n at most 100. Write inDegrees(n, edges), which returns a slice of length n holding the number of edges arriving at each vertex.",
    },
    starter: `func inDegrees(n int, edges [][]int) []int {
	return nil
}`,
    solution: `func inDegrees(n int, edges [][]int) []int {
	degrees := make([]int, n)
	for _, edge := range edges {
		degrees[edge[1]]++
	}
	return degrees
}`,
    explanation: {
      id: "Hanya ujung tujuan edge[1] yang bertambah. Kalau edge[0] ikut ditambah, yang dihitung adalah degree graph tidak berarah. make([]int, n) sudah berisi 0, termasuk untuk vertex yang tidak punya edge.",
      en: "Only the target edge[1] goes up. Adding to edge[0] as well would count the degree of an undirected graph. make([]int, n) already holds 0, also for vertices without edges.",
    },
    task: {
      type: "code",
      tests: [
        { call: "inDegrees(3, [][]int{{0, 1}, {2, 1}})", expected: "[]int{0, 2, 0}" },
        { call: "inDegrees(2, [][]int{{0, 1}, {1, 0}})", expected: "[]int{1, 1}" },
        { call: "inDegrees(0, [][]int{})", expected: "[]int{}", hidden: true },
        { call: "inDegrees(3, [][]int{})", expected: "[]int{0, 0, 0}", hidden: true },
        { call: "inDegrees(4, [][]int{{3, 0}, {2, 0}, {1, 0}})", expected: "[]int{3, 0, 0, 0}", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-graph-1-tree",
    prompt: {
      id: "Tiga graph tidak berarah, masing-masing punya vertex 0 sampai 3. Tiap slice adalah daftar edge satu graph.",
      en: "Three undirected graphs, each with vertices 0 to 3. Each slice is the edge list of one graph.",
    },
    code: `package main

var a = [][]int{{1, 3}, {3, 2}, {2, 1}}
var b = [][]int{{0, 3}, {1, 2}}
var c = [][]int{{2, 0}, {2, 3}, {3, 1}}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Graph yang merupakan tree", en: "The graph that is a tree" },
        options: [
          { id: "a", en: "a" },
          { id: "b", en: "b" },
          { id: "c", en: "c" },
        ],
      },
      {
        prompt: { id: "Graph yang vertex 0-nya tidak punya edge", en: "The graph where vertex 0 has no edge" },
        options: [
          { id: "b", en: "b" },
          { id: "a", en: "a" },
          { id: "c", en: "c" },
        ],
      },
    ],
    explanation: {
      id: "Tree harus terhubung semua dan tanpa cycle, dan hanya c yang memenuhi keduanya. a punya cycle 1, 3, 2 dan vertex 0 terpisah. b tidak punya cycle, tetapi terdiri dari dua bagian, jadi bukan tree.",
      en: "A tree must be fully connected and have no cycle, and only c does both. a has the cycle 1, 3, 2 and vertex 0 stands apart. b has no cycle, but it has two parts, so it is not a tree.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "go-graph-1-star-degrees",
    prompt: {
      id: "Graph ini tidak berarah. Tulis semua output program, satu baris per fmt.Println().",
      en: "This graph is undirected. Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [8, 0],
      (int) => [int(4, 9), int(0, 3)],
      ([n, hub]) => ({
        explanation: {
          id: `hub terhubung ke semua vertex lain, jadi degree-nya ${n - 1}. Vertex setelahnya hanya punya satu edge, yaitu ke hub. Jumlah panjang semua slice adalah ${2 * n - 2}, dua kali banyaknya edge (${n - 1}), karena tiap edge tercatat di dua daftar.`,
          en: `hub is linked to every other vertex, so its degree is ${n - 1}. The vertex after it has a single edge, to hub. The lengths of all slices add up to ${2 * n - 2}, twice the number of edges (${n - 1}), because every edge is recorded in two lists.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	n := ${n}
	hub := ${hub}
	graph := make([][]int, n)
	for v := range n {
		if v == hub {
			continue
		}
		graph[hub] = append(graph[hub], v)
		graph[v] = append(graph[v], hub)
	}
	total := 0
	for _, neighbors := range graph {
		total += len(neighbors)
	}
	fmt.Println(len(graph[hub]))
	fmt.Println(len(graph[(hub+1)%n]))
	fmt.Println(total)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-graph-1-matrix-neighbors",
    prompt: {
      id: "Graph tidak berarah ini disimpan sebagai adjacency matrix. Tulis semua output program, satu baris per fmt.Println().",
      en: "This undirected graph is stored as an adjacency matrix. Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [7, 6, 2],
      (int) => {
        const n = int(6, 8);
        const first = int(2, n - 1);
        return [n, first, int(1, first - 1)];
      },
      ([n, first, second]) => ({
        explanation: {
          id: `Loop membaca kolom dari 0 ke atas, jadi ${second} dicetak sebelum ${first}, walaupun edge ke ${first} ditambahkan lebih dulu. Matrix tidak mengingat urutan edge. checks menjadi ${n}, karena semua kolom harus diperiksa walaupun vertex 0 hanya punya 2 neighbor.`,
          en: `The loop reads the columns from 0 upward, so ${second} is printed before ${first}, although the edge to ${first} was added first. A matrix does not remember the order of edges. checks ends at ${n}, because every column has to be read even though vertex 0 has only 2 neighbors.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	n := ${n}
	matrix := make([][]int, n)
	for u := range n {
		matrix[u] = make([]int, n)
	}
	for _, v := range []int{${first}, ${second}} {
		matrix[0][v] = 1
		matrix[v][0] = 1
	}
	checks := 0
	for v := range n {
		checks++
		if matrix[0][v] == 1 {
			fmt.Println(v)
		}
	}
	fmt.Println("checks", checks)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-graph-1-names",
    prompt: {
      id: "Vertex graph tidak berarah ini adalah nama orang, disimpan dalam map. Tulis semua output program, satu baris per fmt.Println().",
      en: "The vertices of this undirected graph are names of people, kept in a map. Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Daftar joko berisi lina lalu kiki, mengikuti urutan edge. mira didaftarkan tanpa edge, jadi key-nya ada tetapi panjang daftarnya 0. nana tidak pernah didaftarkan, jadi found bernilai false. len saja tidak bisa membedakan keduanya, karena daftar yang tidak ada juga panjangnya 0.",
      en: "The list of joko holds lina and then kiki, following the order of the edges. mira was added without an edge, so the key exists but its list has length 0. nana was never added, so found is false. len alone cannot tell the two apart, because a missing list also has length 0.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	graph := map[string][]string{}
	for _, name := range []string{"joko", "kiki", "lina", "mira"} {
		graph[name] = []string{}
	}
	edges := [][]string{{"lina", "joko"}, {"joko", "kiki"}}
	for _, edge := range edges {
		a, b := edge[0], edge[1]
		graph[a] = append(graph[a], b)
		graph[b] = append(graph[b], a)
	}
	fmt.Println(graph["joko"])
	fmt.Println(len(graph["mira"]), len(graph["nana"]))
	_, found := graph["nana"]
	fmt.Println(found)
}`,
    },
  },
  {
    ...base,
    id: "go-graph-1-weighted",
    prompt: {
      id: "Graph berarah berbobot: tiap edge dari vertex 0 ditulis sebagai {neighbor, bobot}. Program mencari neighbor termurah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "A directed weighted graph: each edge from vertex 0 is written as {neighbor, weight}. The program looks for the cheapest neighbor. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [9, 1, 5],
      (int) => [int(5, 9), int(1, 4), int(5, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Angka pertama di pasangan adalah vertex, angka kedua bobot edge. Neighbor 1 menjadi yang termurah dengan bobot ${a}, lalu neighbor 2 menggantinya dengan ${b}. Bobot ke neighbor 3 (${c}) tidak lebih kecil, jadi tidak ada yang berubah.`,
          en: `The first number of a pair is the vertex, the second the weight of the edge. Neighbor 1 becomes the cheapest with weight ${a}, then neighbor 2 replaces it with ${b}. The weight to neighbor 3 (${c}) is not smaller, so nothing changes.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

func main() {
	fromZero := [][]int{{1, ${a}}, {2, ${b}}, {3, ${c}}}
	best := -1
	lowest := 100
	checked := 0
	for _, edge := range fromZero {
		if edge[1] < lowest {
			best = edge[0]
			lowest = edge[1]
		}
		checked++
	}
	fmt.Println(best, lowest, checked)
}`,
          checkpoints: [
            { line: 15, visit: 1, variables: ["best", "lowest"] },
            { line: 15, visit: 2, variables: ["best", "lowest"] },
            { line: 15, visit: 3, variables: ["best", "lowest"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-graph-1-reverse-trace",
    prompt: {
      id: "Program ini membalik arah semua edge dari sebuah graph berarah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice bersarang seperti [[1] []].",
      en: "This program reverses every edge of a directed graph. Fill in the variables right after the given line has run. Write a nested slice like [[1] []].",
    },
    explanation: {
      id: "Edge u -> v menjadi v -> u, jadi yang ditambah adalah daftar v dengan isi u. reversed[0] akhirnya berisi 1, 2, dan 3, yaitu semua vertex yang menunjuk 0. Tidak ada yang menunjuk 3, jadi daftarnya tetap kosong.",
      en: "The edge u -> v becomes v -> u, so u is added to the list of v. reversed[0] ends up with 1, 2 and 3, all the vertices that point at 0. Nothing points at 3, so its list stays empty.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{2}, {0, 2}, {0}, {0}}
	reversed := make([][]int, 4)
	for u := range len(graph) {
		for _, v := range graph[u] {
			reversed[v] = append(reversed[v], u)
		}
	}
	fmt.Println(reversed)
}`,
      checkpoints: [
        { line: 10, visit: 2, variables: ["reversed"] },
        { line: 10, visit: 3, variables: ["reversed"] },
        { line: 10, visit: 4, variables: ["reversed"] },
      ],
    },
  },
  {
    ...base,
    id: "go-graph-1-memory",
    prompt: {
      id: "Sebuah graph tidak berarah punya 2000 vertex dan 2500 edge.",
      en: "An undirected graph has 2000 vertices and 2500 edges.",
    },
    choices: [
      {
        prompt: { id: "Banyak sel pada adjacency matrix", en: "Number of cells in the adjacency matrix" },
        options: [
          { id: "5000", en: "5000" },
          { id: "4000000", en: "4000000" },
          { id: "2500", en: "2500" },
        ],
      },
      {
        prompt: { id: "Total entri neighbor di semua adjacency list", en: "Total neighbor entries in all adjacency lists" },
        options: [
          { id: "2500", en: "2500" },
          { id: "5000", en: "5000" },
          { id: "4000000", en: "4000000" },
        ],
      },
    ],
    explanation: {
      id: "Matrix selalu berukuran V kali V, yaitu 2000 kali 2000, berapa pun edge-nya. Adjacency list mencatat setiap edge tidak berarah dua kali, jadi ada 5000 entri. Untuk graph yang jarang edge-nya, list jauh lebih hemat.",
      en: "A matrix is always V by V, 2000 times 2000, however many edges there are. Adjacency lists record every undirected edge twice, so there are 5000 entries. For a graph with few edges, lists are far smaller.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "go-graph-1-fix-max-degree",
    prompt: {
      id: "maxDegreeVertex(graph) harus mengembalikan vertex dengan neighbor terbanyak pada graph tidak berarah. Jika seri, ambil nomor terkecil. Jika graph tidak punya vertex, kembalikan -1. Kode ini salah, perbaiki.",
      en: "maxDegreeVertex(graph) should return the vertex with the most neighbors in an undirected graph. On a tie, take the smallest number. If the graph has no vertex, return -1. This code is wrong, fix it.",
    },
    starter: `func maxDegreeVertex(graph [][]int) int {
	best := -1
	most := -1
	for u := range len(graph) {
		for _, v := range graph[u] {
			if v > most {
				most = v
				best = u
			}
		}
	}
	return best
}`,
    solution: `func maxDegreeVertex(graph [][]int) int {
	best := -1
	most := -1
	for u := range len(graph) {
		if len(graph[u]) > most {
			most = len(graph[u])
			best = u
		}
	}
	return best
}`,
    explanation: {
      id: "Degree adalah panjang daftar neighbor, bukan nomor neighbor yang terbesar. Kode lama membandingkan nomor vertex. Pakai > agar saat seri vertex yang lebih awal tetap dipilih, dan mulai dari -1 agar vertex tanpa edge pun bisa terpilih.",
      en: "The degree is the length of the neighbor list, not the largest neighbor number. The old code compared vertex numbers. Use > so the earlier vertex stays on a tie, and start from -1 so that even a vertex without edges can be chosen.",
    },
    task: {
      type: "code",
      tests: [
        { call: "maxDegreeVertex([][]int{{1}, {0, 2}, {1}})", expected: "1" },
        { call: "maxDegreeVertex([][]int{{2, 1}, {0, 3}, {0}, {1}})", expected: "0" },
        { call: "maxDegreeVertex([][]int{})", expected: "-1", hidden: true },
        { call: "maxDegreeVertex([][]int{{}, {}})", expected: "0", hidden: true },
        { call: "maxDegreeVertex([][]int{{3}, {3}, {3}, {0, 1, 2}})", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-graph-1-matrix-to-list",
    prompt: {
      id: "matrix adalah adjacency matrix berarah berukuran n kali n, dengan n paling banyak 50. Tulis matrixToList(matrix) yang mengembalikan adjacency list-nya ([][]int), dengan neighbor urut dari nomor terkecil. Nilai 1 di matrix[u][u] berarti u ada di daftarnya sendiri.",
      en: "matrix is a directed adjacency matrix of size n by n, with n at most 50. Write matrixToList(matrix), which returns its adjacency list ([][]int), with neighbors ordered from the smallest number. A 1 at matrix[u][u] means u is in its own list.",
    },
    starter: `func matrixToList(matrix [][]int) [][]int {
	return nil
}`,
    solution: `func matrixToList(matrix [][]int) [][]int {
	graph := make([][]int, len(matrix))
	for u := range len(matrix) {
		for v := range len(matrix) {
			if matrix[u][v] == 1 {
				graph[u] = append(graph[u], v)
			}
		}
	}
	return graph
}`,
    explanation: {
      id: "Baris u berisi edge yang keluar dari u, dan yang disimpan adalah nomor kolom v, bukan isi selnya. Seluruh baris harus dibaca, karena graph berarah: hanya memeriksa setengah matrix akan kehilangan edge.",
      en: "Row u holds the edges leaving u, and what you store is the column number v, not the value of the cell. The whole row must be read, because the graph is directed: checking only half the matrix loses edges.",
    },
    task: {
      type: "code",
      tests: [
        { call: "matrixToList([][]int{{0, 1, 1}, {0, 0, 0}, {0, 1, 0}})", expected: "[][]int{{1, 2}, {}, {1}}" },
        { call: "matrixToList([][]int{{0, 0}, {1, 0}})", expected: "[][]int{{}, {0}}" },
        { call: "matrixToList([][]int{})", expected: "[]int{}", hidden: true },
        { call: "matrixToList([][]int{{1}})", expected: "[][]int{{0}}", hidden: true },
        { call: "matrixToList([][]int{{0, 0, 0}, {0, 0, 0}, {0, 0, 0}})", expected: "[][]int{{}, {}, {}}", hidden: true },
      ],
    },
  },
];

export const graph1: LevelContent = {
  lesson: {
    level: "graph-1",
    sections: [
      {
        title: { id: "Titik dan hubungan", en: "Points and connections" },
        body: {
          id: "Bayangkan peta kota dan jalan di antaranya. Kota adalah titik, dan jalan adalah hubungan antara dua titik. Struktur seperti itu disebut graph.\n\nTitiknya disebut vertex, dan hubungannya disebut edge. Teman di media sosial, halaman yang saling menautkan, dan sel pada labirin semuanya bisa dilihat sebagai graph.\n\nTree adalah graph yang khusus: semua terhubung dan tidak ada jalan memutar. Graph biasa lebih bebas. Ia boleh punya cycle, yaitu jalur yang kembali ke titik awal, dan boleh punya bagian yang terpisah.",
          en: "Imagine a map of towns and the roads between them. The towns are points, and each road connects two points. Such a structure is called a graph.\n\nThe points are called vertices, and the connections are called edges. Friends on a social network, pages that link to each other and cells of a maze can all be seen as graphs.\n\nA tree is a special graph: everything is connected and there is no way round. A general graph is freer. It may have cycles, which are paths that return to their start, and it may have separate parts.",
        },
      },
      {
        title: { id: "Arah dan bobot", en: "Direction and weight" },
        body: {
          id: "Edge tidak berarah berlaku dua arah, seperti pertemanan. Edge berarah hanya satu arah, seperti mengikuti akun. Edge juga bisa punya bobot, misalnya panjang jalan.\n\nDegree adalah jumlah edge pada sebuah vertex. Pada graph berarah kita membedakan in-degree, yang masuk, dan out-degree, yang keluar.",
          en: "An undirected edge works both ways, like a friendship. A directed edge works one way, like following an account. An edge may also have a weight, such as the length of a road.\n\nThe degree of a vertex is the number of its edges. In a directed graph we separate in-degree, the edges arriving, and out-degree, the edges leaving.",
        },
      },
      {
        title: { id: "Adjacency list", en: "Adjacency list" },
        body: {
          id: "Cara paling umum menyimpan graph adalah adjacency list: untuk setiap vertex, simpan list neighbornya. Di program ini `graph[u]` adalah list neighbor vertex `u`. Kalau nama vertex bukan angka, pakai `map[string][]string` dengan nama sebagai key.\n\n`make([][]int, 4)` membuat empat slice kosong yang terpisah, supaya vertex tanpa edge tetap ada. Di dalam loop, satu edge dicatat dua kali karena edge tidak berarah. Untuk edge berarah, cukup `graph[u] = append(graph[u], v)`. Kalau graph-nya tidak berubah, kamu juga bisa menulisnya langsung sebagai `[][]int{...}`.\n\nHasilnya, list vertex 0 berisi 1 dan 2, sedangkan list vertex 3 kosong.",
          en: "The most common way to store a graph is an adjacency list: for every vertex, keep the list of its neighbors. In this program `graph[u]` is the neighbor list of vertex `u`. When vertex names are not numbers, use a `map[string][]string` with the names as keys.\n\n`make([][]int, 4)` creates four separate empty slices, so a vertex without edges still exists. Inside the loop, one edge is recorded twice because it is undirected. For a directed edge, `graph[u] = append(graph[u], v)` is enough. When the graph does not change, you can also write it directly as `[][]int{...}`.\n\nAs a result, the list of vertex 0 holds 1 and 2, while the list of vertex 3 is empty.",
        },
        code: `package main

import "fmt"

func main() {
	edges := [][]int{{0, 1}, {0, 2}}
	graph := make([][]int, 4)
	for _, edge := range edges {
		graph[edge[0]] = append(graph[edge[0]], edge[1])
		graph[edge[1]] = append(graph[edge[1]], edge[0])
	}
	fmt.Println(graph)
}`,
      },
      {
        title: { id: "Adjacency matrix", en: "Adjacency matrix" },
        body: {
          id: "Cara lain adalah matrix berukuran V kali V, dengan V sebagai jumlah vertex. Sel baris `u` kolom `v` bernilai 1 jika ada edge.\n\nMatrix menjawab \"apakah u terhubung ke v\" dalam O(1), tetapi memakai memori O(V²) walaupun edge-nya sedikit. Adjacency list memakai memori O(V + E), dengan E sebagai jumlah edge. Membaca semua neighbor `u` hanya butuh sebanyak degree-nya, sedangkan pada matrix butuh V langkah.\n\nKarena banyak graph nyata jarang edge-nya, kita biasanya memakai adjacency list.",
          en: "Another way is a matrix of size V by V, where V is the number of vertices. The cell in row `u`, column `v` is 1 when there is an edge.\n\nA matrix answers \"is u connected to v\" in O(1), but uses O(V²) memory even with few edges. An adjacency list uses O(V + E) memory, where E is the number of edges. Reading all neighbors of `u` takes only as long as its degree, while a matrix needs V steps.\n\nSince many real graphs have few edges, we usually use an adjacency list.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Sebelum menulis kode, pastikan: berarah atau tidak, berbobot atau tidak, nomor vertex mulai dari mana, dan apakah ada vertex tanpa edge. Lupa mencatat arah balik adalah kesalahan paling sering pada graph tidak berarah.\n\nCoba gambar graph kecil di kertas, lalu tulis adjacency list-nya dengan tangan. Hitung panjang semua list. Pada graph tidak berarah, totalnya harus dua kali jumlah edge.",
          en: "Before writing code, make sure: directed or not, weighted or not, where vertex numbers start and whether some vertex has no edges. Forgetting the reverse direction is the most common mistake with undirected graphs.\n\nTry drawing a small graph on paper, then write its adjacency list by hand. Add up the lengths of all lists. In an undirected graph, the total must be twice the number of edges.",
        },
      },
    ],
  },
  questions,
};

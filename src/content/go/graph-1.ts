import type { LevelContent, Question } from "../types";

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

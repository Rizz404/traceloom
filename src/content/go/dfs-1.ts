import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "dfs-1" };

const questions: Question[] = [
  {
    ...base,
    id: "go-dfs-1-enter-leave",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "visit masuk ke neighbor pertama sampai habis sebelum mencoba neighbor berikutnya. Jadi 0, 3, 1 dimasuki, lalu 1 dan 3 selesai, baru 2. Saat di 2, seen[1] sudah true.",
      en: "visit goes all the way into the first neighbor before trying the next one. So 0, 3 and 1 are entered, then 1 and 3 finish, and only then comes 2. At 2, seen[1] is already true.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{3, 2}, {}, {1}, {1}}
	seen := make([]bool, 4)
	var visit func(u int)
	visit = func(u int) {
		seen[u] = true
		fmt.Println("in", u)
		for _, v := range graph[u] {
			if !seen[v] {
				visit(v)
			}
		}
		fmt.Println("out", u)
	}
	visit(0)
}`,
    },
  },
  {
    ...base,
    id: "go-dfs-1-vs-bfs",
    prompt: {
      id: "Kedua pencarian mulai dari 0 dan memeriksa neighbor sesuai urutan daftar. DFS di sini versi rekursif, yang mencatat vertex saat pertama dimasuki.",
      en: "Both searches start at 0 and check neighbors in list order. DFS here is the recursive one, which records a vertex when it is first entered.",
    },
    code: `package main

var graph = [][]int{
	{3, 1},    // 0
	{0},       // 1
	{3},       // 2
	{0, 2, 4}, // 3
	{3},       // 4
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Urutan DFS", en: "DFS order" },
        options: [
          { id: "0, 3, 1, 2, 4", en: "0, 3, 1, 2, 4" },
          { id: "0, 3, 2, 4, 1", en: "0, 3, 2, 4, 1" },
          { id: "0, 1, 3, 4, 2", en: "0, 1, 3, 4, 2" },
        ],
      },
      {
        prompt: { id: "Vertex ketiga pada BFS", en: "Third vertex in BFS" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "1", en: "1" },
        ],
      },
    ],
    explanation: {
      id: "DFS menyelesaikan seluruh cabang 3, termasuk 2 dan 4, sebelum kembali ke 1. BFS memproses semua neighbor 0 dulu, yaitu 3 lalu 1, jadi vertex ketiganya 1.",
      en: "DFS finishes the whole branch of 3, including 2 and 4, before going back to 1. BFS handles all neighbors of 0 first, 3 and then 1, so its third vertex is 1.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "go-dfs-1-reachable",
    prompt: {
      id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex, boleh punya cycle. Tulis reachable(graph, start, goal) yang mengembalikan true jika ada jalur dari start ke goal. Vertex selalu bisa mencapai dirinya sendiri. Kedua vertex selalu ada.",
      en: "graph is a directed adjacency list with at most 100 vertices and may have cycles. Write reachable(graph, start, goal), which returns true when there is a path from start to goal. A vertex can always reach itself. Both vertices always exist.",
    },
    starter: `func reachable(graph [][]int, start int, goal int) bool {
	return false
}`,
    solution: `func reachable(graph [][]int, start int, goal int) bool {
	seen := make([]bool, len(graph))
	var search func(u int) bool
	search = func(u int) bool {
		if u == goal {
			return true
		}
		seen[u] = true
		for _, v := range graph[u] {
			if !seen[v] && search(v) {
				return true
			}
		}
		return false
	}
	return search(start)
}`,
    explanation: {
      id: "seen mencegah pencarian berputar pada cycle. Hasil true harus diteruskan ke pemanggil. Kesalahan yang sering terjadi adalah memanggil pencarian untuk neighbor lalu membuang hasilnya.",
      en: "seen stops the search from going round a cycle. A true result has to be passed back to the caller. A common mistake is to call the search for a neighbor and throw its result away.",
    },
    task: {
      type: "code",
      tests: [
        { call: "reachable([][]int{{1}, {2}, {0}, {}}, 0, 2)", expected: "true" },
        { call: "reachable([][]int{{1}, {2}, {0}, {}}, 0, 3)", expected: "false" },
        { call: "reachable([][]int{{}}, 0, 0)", expected: "true", hidden: true },
        { call: "reachable([][]int{{1}, {}}, 1, 0)", expected: "false", hidden: true },
        { call: "reachable([][]int{{1, 2}, {0}, {3}, {}}, 0, 3)", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-dfs-1-stack-trace",
    prompt: {
      id: "DFS ini memakai slice sebagai stack. append menaruh di ujung, dan elemen terakhir diambil lebih dulu. Tulis slice seperti [1 2]. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This DFS uses a slice as its stack. append puts at the end, and the last element is taken first. Write a slice like [1 2]. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Neighbor 3 dimasukkan sebelum 1, jadi 1 berada di ujung dan keluar lebih dulu. Karena itu urutannya 0, 1, 2, 3, berbeda dari versi rekursif yang masuk ke 3 lebih dulu. Vertex baru ditandai saat keluar dari stack.",
      en: "Neighbor 3 is added before 1, so 1 is at the end and comes out first. That is why the order is 0, 1, 2, 3, unlike the recursive version, which enters 3 first. A vertex is marked only when it leaves the stack.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{3, 1}, {2}, {}, {}}
	seen := make([]bool, 4)
	order := []int{}
	stack := []int{0}
	for len(stack) > 0 {
		u := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		if seen[u] {
			continue
		}
		seen[u] = true
		stack = append(stack, graph[u]...)
		order = append(order, u)
	}
	fmt.Println(order)
}`,
      checkpoints: [
        { line: 18, visit: 1, variables: ["u", "stack", "order"] },
        { line: 18, visit: 2, variables: ["u", "stack", "order"] },
        { line: 18, visit: 3, variables: ["u", "stack", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "go-dfs-1-chain-cost",
    prompt: {
      id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 10, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the fmt.Println() calls when work(n) is called once, for n ≥ 1. How many are there for n = 10, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "fmt.Println untuk visit berjalan sekali untuk tiap dari n vertex. fmt.Println untuk edge berjalan sekali untuk tiap dari n - 1 edge berarah. Totalnya 2n - 1, atau 19 untuk n = 10.",
      en: "The fmt.Println for a visit runs once for each of the n vertices. The fmt.Println for an edge runs once for each of the n - 1 directed edges. The total is 2n - 1, or 19 for n = 10.",
    },
    task: {
      type: "complexity",
      code: `func work(n int) {
	graph := make([][]int, n)
	for i := 0; i < n-1; i++ {
		graph[i] = append(graph[i], i+1)
	}
	seen := make([]bool, n)
	var visit func(u int)
	visit = func(u int) {
		seen[u] = true
		fmt.Println("visit", u)
		for _, v := range graph[u] {
			fmt.Println("edge", u, v)
			if !seen[v] {
				visit(v)
			}
		}
	}
	visit(0)
}`,
      call: "work(n)",
      n: 10,
      formula: "2n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "go-dfs-1-order",
    prompt: {
      id: "graph adalah adjacency list dengan paling banyak 100 vertex, boleh punya cycle. Tulis dfsOrder(graph, start) dengan DFS rekursif: catat vertex saat pertama dimasuki, lalu periksa neighbornya sesuai urutan daftar. Kembalikan slice berisi hanya vertex yang bisa dicapai. start selalu ada.",
      en: "graph is an adjacency list with at most 100 vertices and may have cycles. Write dfsOrder(graph, start) with recursive DFS: record a vertex when it is first entered, then check its neighbors in list order. Return a slice of only the reachable vertices. start always exists.",
    },
    starter: `func dfsOrder(graph [][]int, start int) []int {
	return nil
}`,
    solution: `func dfsOrder(graph [][]int, start int) []int {
	seen := make([]bool, len(graph))
	order := []int{}
	var enter func(u int)
	enter = func(u int) {
		seen[u] = true
		order = append(order, u)
		for _, v := range graph[u] {
			if !seen[v] {
				enter(v)
			}
		}
	}
	enter(start)
	return order
}`,
    explanation: {
      id: "seen dan order dibagi oleh semua panggilan, karena closure memakai variabel seen dan order yang sama. Kalau seen dibuat baru di tiap panggilan, cycle membuat rekursi terus berjalan sampai stack overflow. Pemeriksaan seen dilakukan tepat sebelum masuk, karena cabang sebelumnya mungkin sudah mengunjungi vertex itu.",
      en: "seen and order are shared by all calls, because the closure uses the same seen and order variables. If each call made a new seen, a cycle would keep the recursion going until a stack overflow. The check happens right before entering, because an earlier branch may have visited that vertex already.",
    },
    task: {
      type: "code",
      tests: [
        { call: "dfsOrder([][]int{{1, 3}, {2}, {}, {}}, 0)", expected: "[]int{0, 1, 2, 3}" },
        { call: "dfsOrder([][]int{{1}, {2}, {0}}, 2)", expected: "[]int{2, 0, 1}" },
        { call: "dfsOrder([][]int{{}}, 0)", expected: "[]int{0}", hidden: true },
        { call: "dfsOrder([][]int{{1, 2}, {2}, {}, {0}}, 0)", expected: "[]int{0, 1, 2}", hidden: true },
        { call: "dfsOrder([][]int{{2, 1}, {0, 3}, {0, 1}, {1}}, 0)", expected: "[]int{0, 2, 1, 3}", hidden: true },
      ],
    },
  },
];

export const dfs1: LevelContent = {
  lesson: {
    level: "dfs-1",
    sections: [
      {
        title: { id: "Masuk sedalam mungkin", en: "Go as deep as you can" },
        body: {
          id: "Bayangkan menjelajahi labirin sambil memegang tali. Kamu memilih satu lorong dan terus maju. Saat buntu, kamu mengikuti tali mundur ke persimpangan terakhir yang masih punya lorong baru.\n\nDepth-First Search, atau DFS, bekerja seperti itu. Ia mengikuti satu neighbor sejauh mungkin, baru kembali untuk mencoba yang lain.",
          en: "Imagine exploring a maze while holding a string. You pick one corridor and keep going. At a dead end you follow the string back to the last junction that still has a new corridor.\n\nDepth-First Search, or DFS, works like that. It follows one neighbor as far as possible, and only then returns to try another.",
        },
      },
      {
        title: { id: "DFS dengan rekursi", en: "DFS with recursion" },
        body: {
          id: "Rekursi cocok untuk DFS, karena call stack berperan sebagai tali. Setiap panggilan menandai vertexnya di slice `seen`, lalu memanggil dirinya untuk setiap neighbor yang belum ditandai. Closure yang memanggil dirinya harus dideklarasikan dulu dengan `var visit func(u int)`, baru diisi.\n\nDi program ini urutan masuknya 0, 1, 3, 2. Setelah 3 tidak punya neighbor, panggilannya selesai, lalu panggilan 1 selesai. Baru panggilan 0 melanjutkan loop ke neighbor 2. Vertex 2 melihat 3, tetapi 3 sudah ditandai.",
          en: "Recursion fits DFS, because the call stack plays the role of the string. Each call marks its vertex in the `seen` slice, then calls itself for every neighbor not marked yet. A closure that calls itself has to be declared first with `var visit func(u int)` and assigned afterwards.\n\nIn this program the order of entry is 0, 1, 3, 2. Since 3 has no neighbors, its call ends, then the call for 1 ends. Only then does the call for 0 move on to neighbor 2. Vertex 2 sees 3, but 3 is already marked.",
        },
        code: `package main

import "fmt"

func main() {
	graph := [][]int{{1, 2}, {3}, {3}, {}}
	seen := make([]bool, 4)
	var visit func(u int)
	visit = func(u int) {
		seen[u] = true
		fmt.Println(u)
		for _, v := range graph[u] {
			if !seen[v] {
				visit(v)
			}
		}
	}
	visit(0)
}`,
      },
      {
        title: { id: "DFS dengan stack sendiri", en: "DFS with your own stack" },
        body: {
          id: "Setiap pemanggilan yang belum selesai memakai memori. Untuk graph yang sangat panjang, kamu bisa memakai slice sebagai stack: ambil elemen terakhir, lewati yang sudah ditandai, tandai, lalu `append` semua neighbornya.\n\nKarena yang terakhir masuk keluar pertama, neighbor terakhir diproses lebih dulu. Urutannya bisa berbeda dari versi rekursif, dan keduanya tetap DFS yang sah.",
          en: "Every unfinished call uses memory. For a very long graph, you can use a slice as a stack: take the last element, skip what is marked, mark it, then `append` all its neighbors.\n\nSince the last one in comes out first, the last neighbor is processed first. The order can differ from the recursive version, and both are still valid DFS.",
        },
      },
      {
        title: { id: "Biaya dan kegunaan", en: "Cost and uses" },
        body: {
          id: "Setiap vertex ditandai sekali dan setiap daftar neighbor dibaca sekali, jadi waktunya O(V + E). Memorinya O(V) untuk `seen` dan call stack. Versi dengan stack sendiri bisa menyimpan sampai sebanyak edge.\n\nDFS cocok untuk menjawab apakah tujuan bisa dicapai. Jalur yang ditemukannya tidak dijamin terpendek. Untuk langkah paling sedikit, pakai BFS.",
          en: "Every vertex is marked once and every neighbor list is read once, so the time is O(V + E). The memory is O(V) for `seen` and the call stack. The version with its own stack can hold as many entries as there are edges.\n\nDFS is good for answering whether a goal can be reached. The path it finds is not promised to be the shortest. For the fewest steps, use BFS.",
        },
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Lupa `seen`, sehingga cycle membuat rekursi berakhir dengan stack overflow. Membuat `seen` baru di setiap panggilan. Menyimpan `seen` sebagai variabel package dan lupa membuatnya ulang sebelum pencarian berikutnya. Tidak meneruskan hasil `return` dari panggilan rekursif. Mengira DFS dari satu titik mencapai seluruh graph.\n\nUntuk melacak DFS rekursif, tulis call stack seperti tumpukan kartu. Setiap panggilan menambah satu kartu berisi vertex dan posisi loop-nya. Saat loop habis, kartu teratas diambil dan kartu di bawahnya melanjutkan dari posisi yang tersimpan.\n\nPerhatikan juga kapan hasil dicatat. Mencatat saat masuk dan mencatat saat keluar menghasilkan urutan yang berbeda. Tentukan mana yang diminta soal sebelum menulis kode. Lalu cek hasilnya dengan graph kecil yang punya cycle.",
          en: "Forgetting `seen`, so a cycle makes the recursion end with a stack overflow. Creating a new `seen` in every call. Keeping `seen` as a package variable and forgetting to create it again before the next search. Not passing on the `return` value of a recursive call. Assuming a DFS from one point reaches the whole graph.\n\nTo trace a recursive DFS, write the call stack like a pile of cards. Each call adds one card holding the vertex and its loop position. When the loop is done, the top card is removed and the card below continues from its saved position.\n\nAlso watch when a result is recorded. Recording on entry and recording on exit give different orders. Decide which one the task asks for before you write code. Then check the result on a small graph with a cycle.",
        },
      },
    ],
  },
  questions,
};

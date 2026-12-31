import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dfs-2" };

const questions: Question[] = [
  {
    ...base,
    id: "go-dfs-2-components-output",
    prompt: {
      id: "Graph ini tidak berarah. Tulis semua output program, satu baris per fmt.Println().",
      en: "This graph is undirected. Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Loop luar hanya memulai DFS dari vertex yang belum dikunjungi, dan setiap awal baru adalah satu component. Component-nya adalah {0, 4, 5}, {1, 3}, dan {2}. Vertex tanpa edge tetap dihitung.",
      en: "The outer loop starts a DFS only from a vertex not visited yet, and every new start is one component. The components are {0, 4, 5}, {1, 3} and {2}. A vertex without edges still counts.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{4}, {3}, {}, {1}, {0, 5}, {4}}
	seen := make([]bool, 6)
	var size func(u int) int
	size = func(u int) int {
		seen[u] = true
		total := 1
		for _, v := range graph[u] {
			if !seen[v] {
				total += size(v)
			}
		}
		return total
	}
	count := 0
	for u := range graph {
		if !seen[u] {
			count++
			fmt.Println(u, size(u))
		}
	}
	fmt.Println(count)
}`,
    },
  },
  {
    ...base,
    id: "go-dfs-2-parent",
    prompt: {
      id: "Graph tidak berarah ini punya dua edge: 0-1 dan 0-2. main memanggil hasCycle mulai dari vertex 0 dengan seen berisi false semua.",
      en: "This undirected graph has two edges: 0-1 and 0-2. main calls hasCycle from vertex 0 with seen holding only false.",
    },
    code: `package main

import "fmt"

func hasCycle(graph [][]int, seen []bool, u int) bool {
	seen[u] = true
	for _, v := range graph[u] {
		if seen[v] {
			return true
		}
		if hasCycle(graph, seen, v) {
			return true
		}
	}
	return false
}

func main() {
	graph := [][]int{{1, 2}, {0}, {0}}
	fmt.Println(hasCycle(graph, make([]bool, 3), 0))
}`,
    choices: [
      {
        prompt: { id: "Output program", en: "Output of the program" },
        options: [
          { id: "true, walaupun tidak ada cycle", en: "true, although there is no cycle" },
          { id: "false", en: "false" },
          { id: "Rekursi tidak pernah berhenti", en: "The recursion never stops" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang benar", en: "The correct fix" },
        options: [
          { id: "Hapus seen[u] = true", en: "Remove seen[u] = true" },
          { id: "Lewati neighbor yang merupakan parent", en: "Skip the neighbor that is the parent" },
          { id: "Selalu kembalikan false", en: "Always return false" },
        ],
      },
    ],
    explanation: {
      id: "Dari 1, neighbor 0 sudah ditandai di seen karena itu vertex asal kita. Edge yang sama terbaca dari dua sisi, bukan cycle. Kirim parent sebagai parameter dan lewati vertex itu.",
      en: "From 1, neighbor 0 is already marked in seen because it is where we came from. That is the same edge read from its other side, not a cycle. Pass the parent as a parameter and skip it.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "go-dfs-2-count-components",
    prompt: {
      id: "Graph tidak berarah punya vertex 0 sampai n - 1, dengan n paling banyak 100. Tulis countComponents(n, edges) yang mengembalikan jumlah connected component. Vertex tanpa edge adalah satu component. edges boleh mengandung cycle.",
      en: "An undirected graph has vertices 0 to n - 1, with n at most 100. Write countComponents(n, edges), which returns the number of connected components. A vertex without edges is one component. edges may form cycles.",
    },
    starter: `func countComponents(n int, edges [][]int) int {
	return 0
}`,
    solution: `func countComponents(n int, edges [][]int) int {
	graph := make([][]int, n)
	for _, edge := range edges {
		graph[edge[0]] = append(graph[edge[0]], edge[1])
		graph[edge[1]] = append(graph[edge[1]], edge[0])
	}
	seen := make([]bool, n)
	var mark func(u int)
	mark = func(u int) {
		seen[u] = true
		for _, v := range graph[u] {
			if !seen[v] {
				mark(v)
			}
		}
	}
	count := 0
	for u := range n {
		if !seen[u] {
			count++
			mark(u)
		}
	}
	return count
}`,
    explanation: {
      id: "Setiap DFS baru menandai satu component penuh, jadi hitung berapa kali DFS dimulai. Rumus n dikurangi jumlah edge salah jika ada cycle.",
      en: "Every new DFS marks one whole component, so count how many times a DFS starts. The formula n minus the number of edges is wrong when there is a cycle.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countComponents(5, [][]int{{0, 1}, {3, 4}})", expected: "3" },
        { call: "countComponents(3, [][]int{{0, 1}, {1, 2}})", expected: "1" },
        { call: "countComponents(0, [][]int{})", expected: "0", hidden: true },
        { call: "countComponents(4, [][]int{})", expected: "4", hidden: true },
        { call: "countComponents(4, [][]int{{0, 1}, {1, 2}, {2, 0}})", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-dfs-2-state-trace",
    prompt: {
      id: "Graph ini berarah. state berisi 0 (belum dikunjungi), 1 (masih di jalur aktif), atau 2 (selesai). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [0 1].",
      en: "This graph is directed. state holds 0 (not visited), 1 (on the active path) or 2 (finished). Fill in the variables right after the given line has run. Write a slice like [0 1].",
    },
    explanation: {
      id: "Vertex menjadi 1 saat dimasuki dan 2 saat semua neighbornya selesai. Vertex 1 selesai lebih dulu, lalu 3. Saat 2 memeriksa 1, statusnya sudah 2, jadi itu bukan cycle.",
      en: "A vertex becomes 1 when entered and 2 when all its neighbors are done. Vertex 1 finishes first, then 3. When 2 checks 1, its state is already 2, so that is not a cycle.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{3, 2}, {}, {1}, {1}}
	state := make([]int, 4)
	var visit func(u int)
	visit = func(u int) {
		state[u] = 1
		for _, v := range graph[u] {
			if state[v] == 0 {
				visit(v)
			}
		}
		state[u] = 2
	}
	visit(0)
	fmt.Println(state)
}`,
      checkpoints: [
        { line: 10, visit: 3, variables: ["u", "state"] },
        { line: 16, visit: 2, variables: ["u", "state"] },
        { line: 10, visit: 4, variables: ["u", "state"] },
      ],
    },
  },
  {
    ...base,
    id: "go-dfs-2-which-cycle",
    prompt: {
      id: "Keduanya graph berarah. A punya edge 0 -> 1, 0 -> 2, 1 -> 2. B punya edge 0 -> 2, 2 -> 1, 1 -> 0. DFS memakai tiga status: belum, aktif, selesai.",
      en: "Both graphs are directed. A has the edges 0 -> 1, 0 -> 2, 1 -> 2. B has the edges 0 -> 2, 2 -> 1, 1 -> 0. DFS uses three states: new, active, finished.",
    },
    choices: [
      {
        prompt: { id: "Graph yang punya cycle", en: "Which graph has a cycle" },
        options: [
          { id: "A saja", en: "Only A" },
          { id: "A dan B", en: "A and B" },
          { id: "B saja", en: "Only B" },
        ],
      },
      {
        prompt: { id: "Cycle terdeteksi saat DFS menemukan edge ke vertex yang...", en: "A cycle is detected when DFS finds an edge to a vertex that is..." },
        options: [
          { id: "aktif", en: "active" },
          { id: "selesai", en: "finished" },
          { id: "belum dikunjungi", en: "new" },
        ],
      },
    ],
    explanation: {
      id: "Di A, vertex 2 dicapai dua kali, tetapi tidak ada arah yang kembali. Di B, edge 1 -> 0 menuju vertex yang masih aktif di jalur saat ini. Sekadar pernah dikunjungi belum berarti cycle.",
      en: "In A, vertex 2 is reached twice, but no direction leads back. In B, the edge 1 -> 0 points to a vertex still active on the current path. Being visited before does not yet mean a cycle.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "go-dfs-2-has-cycle",
    prompt: {
      id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex, dan tidak harus terhubung. Tulis hasCycle(graph) yang mengembalikan true jika ada cycle di mana saja. Edge dari vertex ke dirinya sendiri adalah cycle.",
      en: "graph is a directed adjacency list with at most 100 vertices, not necessarily connected. Write hasCycle(graph), which returns true when there is a cycle anywhere. An edge from a vertex to itself is a cycle.",
    },
    starter: `func hasCycle(graph [][]int) bool {
	return false
}`,
    solution: `func hasCycle(graph [][]int) bool {
	state := make([]int, len(graph))
	var search func(u int) bool
	search = func(u int) bool {
		state[u] = 1
		for _, v := range graph[u] {
			if state[v] == 1 {
				return true
			}
			if state[v] == 0 && search(v) {
				return true
			}
		}
		state[u] = 2
		return false
	}
	for u := range graph {
		if state[u] == 0 && search(u) {
			return true
		}
	}
	return false
}`,
    explanation: {
      id: "Edge ke vertex aktif berarti kita kembali ke jalur sendiri. Vertex yang selesai aman untuk dilewati. Mulai DFS dari setiap vertex yang belum dikunjungi, karena cycle bisa ada di bagian yang tidak terhubung dengan vertex 0.",
      en: "An edge to an active vertex means we came back to our own path. Finished vertices are safe to skip. Start a DFS from every new vertex, because a cycle can sit in a part that vertex 0 does not reach.",
    },
    task: {
      type: "code",
      tests: [
        { call: "hasCycle([][]int{{1}, {2}, {0}})", expected: "true" },
        { call: "hasCycle([][]int{{1, 2}, {2}, {}})", expected: "false" },
        { call: "hasCycle([][]int{})", expected: "false", hidden: true },
        { call: "hasCycle([][]int{{0}})", expected: "true", hidden: true },
        { call: "hasCycle([][]int{{}, {2}, {3}, {1}})", expected: "true", hidden: true },
        { call: "hasCycle([][]int{{1, 2}, {3}, {3}, {}})", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-dfs-2-largest",
    prompt: { id: "Graph ini berisi beberapa rantai tidak berarah. Loop tidak menambah edge antara i - 1 dan i pada dua posisi tertentu. Tulis semua output program, satu baris per fmt.Println().", en: "This graph is made of several undirected chains. The loop leaves out the edge between i - 1 and i at two positions. Write everything the program prints, one line per fmt.Println()." },
    ...varying(
      [3, 9],
      (int) => {
        const p = int(3, 8);
        return [p, p + int(1, Math.min(p - 1, 11 - p))];
      },
      ([p, q]) => ({
        explanation: {
          id: `Ada tiga component yang mulai dari 0, ${p}, dan ${q}, berukuran ${p}, ${q - p}, dan ${12 - q}. Angka kedua bukan ukuran component itu, tetapi yang terbesar sejauh ini, jadi tidak pernah turun. Hasil akhirnya ${Math.max(p, q - p, 12 - q)}.`,
          en: `There are three components starting at 0, ${p} and ${q}, of sizes ${p}, ${q - p} and ${12 - q}. The second number is not the size of that component but the largest so far, so it never goes down. It ends at ${Math.max(p, q - p, 12 - q)}.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	n := 12
	graph := make([][]int, n)
	for i := 1; i < n; i++ {
		if i == ${p} || i == ${q} {
			continue
		}
		graph[i-1] = append(graph[i-1], i)
		graph[i] = append(graph[i], i-1)
	}
	seen := make([]bool, n)
	var size func(u int) int
	size = func(u int) int {
		seen[u] = true
		total := 1
		for _, v := range graph[u] {
			if !seen[v] {
				total += size(v)
			}
		}
		return total
	}
	largest := 0
	for u := range n {
		if seen[u] {
			continue
		}
		largest = max(largest, size(u))
		fmt.Println(u, largest)
	}
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-dfs-2-labels",
    prompt: { id: "Graph tidak berarah ini punya vertex 0 sampai 5. Setiap component diberi nomor. Tulis semua output program, satu baris per fmt.Println().", en: "This undirected graph has vertices 0 to 5. Every component gets a number. Write everything the program prints, one line per fmt.Println()." },
    ...varying(
      [3, 1, 4],
      (int) => {
        const a = int(1, 5);
        const rest = [1, 2, 3, 4, 5].filter((v) => v !== a);
        const i = int(0, 3);
        return [a, rest[i], rest[(i + int(1, 3)) % 4]];
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Edge pertama menyatukan 0 dan ${a}, edge kedua menyatukan ${b} dan ${c}. Nomor diberikan menurut urutan loop luar menemukan component baru, jadi 0 dan ${a} mendapat 0. Vertex tanpa edge mendapat nomornya sendiri. Sama nomornya berarti terhubung: ${b} dengan ${c} ya, ${b} dengan 0 tidak.`,
          en: `The first edge joins 0 and ${a}, the second joins ${b} and ${c}. Numbers are handed out in the order the outer loop finds new components, so 0 and ${a} get 0. A vertex without edges gets its own number. Equal numbers mean connected: ${b} with ${c} yes, ${b} with 0 no.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	edges := [][]int{{0, ${a}}, {${b}, ${c}}}
	graph := make([][]int, 6)
	for _, edge := range edges {
		u, v := edge[0], edge[1]
		graph[u] = append(graph[u], v)
		graph[v] = append(graph[v], u)
	}
	label := []int{-1, -1, -1, -1, -1, -1}
	var mark func(u int, id int)
	mark = func(u int, id int) {
		label[u] = id
		for _, v := range graph[u] {
			if label[v] == -1 {
				mark(v, id)
			}
		}
	}
	id := 0
	for u := range 6 {
		if label[u] == -1 {
			mark(u, id)
			id++
		}
	}
	fmt.Println(label)
	fmt.Println(label[${b}] == label[${c}], label[0] == label[${b}])
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-dfs-2-edge-states",
    prompt: { id: "Graph ini berarah. state berisi 0 (belum), 1 (aktif), atau 2 (selesai). Tulis semua output program, satu baris per fmt.Println().", en: "This graph is directed. state holds 0 (new), 1 (active) or 2 (finished). Write everything the program prints, one line per fmt.Println()." },
    explanation: { id: "Jalurnya 0, 2, 1. Dari 1, edge ke 0 menuju status 1, jadi ada cycle. Lalu 1 memasuki 3 dan selesai. Kembali ke 2, vertex 3 sudah berstatus 2, sehingga edge 2 -> 3 bukan cycle.", en: "The path is 0, 2, 1. From 1, the edge to 0 points at state 1, so there is a cycle. Then 1 enters 3 and finishes. Back at 2, vertex 3 is already in state 2, so the edge 2 -> 3 is not a cycle." },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	graph := [][]int{{2}, {0, 3}, {1, 3}, {}}
	state := make([]int, 4)
	var visit func(u int)
	visit = func(u int) {
		state[u] = 1
		for _, v := range graph[u] {
			if state[v] == 0 {
				visit(v)
			} else {
				fmt.Println(u, v, state[v])
			}
		}
		state[u] = 2
	}
	visit(0)
}`,
    },
  },
  {
    ...base,
    id: "go-dfs-2-from-trace",
    prompt: { id: "Graph ini tidak berarah. from[v] berisi vertex asal v, -1 untuk vertex awal, dan -2 selama v belum dikunjungi. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].", en: "This graph is undirected. from[v] holds the vertex v was entered from, -1 for the start, and -2 while v has not been visited. Fill in the variables right after the given line has run. Write a slice like [1 2]." },
    ...varying(
      [2, 4, 3],
      (int) => {
        const nodes = [1, 2, 3, 4];
        return Array.from({ length: 3 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Vertex dimasuki dengan urutan 0, ${a}, ${b}, ${c}, masing-masing dari vertex sebelumnya. Vertex ${c} punya edge ke ${a}, yang sudah dikunjungi tetapi bukan asalnya, jadi ada cycle. Melihat kembali vertex asal tidak dihitung, dan vertex tanpa edge tetap bernilai -2.`,
          en: `The vertices are entered in the order 0, ${a}, ${b}, ${c}, each from the one before. Vertex ${c} has an edge to ${a}, which is visited but is not where it came from, so there is a cycle. Seeing its own origin again does not count, and the vertex without edges stays at -2.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

func main() {
	graph := make([][]int, 5)
	graph[0] = []int{${a}}
	graph[${a}] = []int{0, ${b}, ${c}}
	graph[${b}] = []int{${a}, ${c}}
	graph[${c}] = []int{${b}, ${a}}
	from := []int{-2, -2, -2, -2, -2}
	found := -1
	var visit func(u int, parent int)
	visit = func(u int, parent int) {
		from[u] = parent
		for _, v := range graph[u] {
			if from[v] == -2 {
				visit(v, u)
			} else if v != parent && found == -1 {
				found = u
			}
		}
	}
	visit(0, -1)
	fmt.Println(found)
}`,
          checkpoints: [
            { line: 15, visit: 2, variables: ["u", "from"] },
            { line: 15, visit: 3, variables: ["u", "from"] },
            { line: 15, visit: 4, variables: ["u", "from"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-dfs-2-forest-count",
    prompt: { id: "Sebuah graph tidak berarah punya 11 vertex dan 9 edge, tanpa edge ganda, dan tidak punya cycle.", en: "An undirected graph has 11 vertices and 9 edges, with no repeated edges and no cycle." },
    choices: [
      {
        prompt: { id: "Banyak connected component", en: "Number of connected components" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "9", en: "9" },
        ],
      },
      {
        prompt: { id: "Jika ditambah satu edge baru di antara dua vertex yang sudah satu component", en: "If one new edge is added between two vertices already in the same component" },
        options: [
          { id: "Jumlah component berkurang satu", en: "There is one component fewer" },
          { id: "Jumlah component tetap dan muncul cycle", en: "The count stays the same and a cycle appears" },
          { id: "Jumlah component bertambah satu", en: "There is one component more" },
        ],
      },
    ],
    explanation: { id: "Tanpa cycle, setiap edge menyatukan dua component yang tadinya terpisah. Mulai dari 11 component, 9 edge menyisakan 11 - 9 = 2. Edge di dalam satu component tidak menyatukan apa pun, tetapi membuat jalur kedua antara dua vertex, yaitu cycle.", en: "Without a cycle, every edge joins two components that were apart. Starting from 11 components, 9 edges leave 11 - 9 = 2. An edge inside one component joins nothing, but makes a second route between two vertices, which is a cycle." },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "go-dfs-2-forgot-finish",
    prompt: { id: "Kode ini lupa mengubah status menjadi 2. hasCycle(0) dipanggil pada graph tersebut.", en: "This code forgets to set a state to 2. hasCycle(0) is called on the graph." },
    code: `package main

var graph = [][]int{{1, 3}, {2}, {}, {2}}
var state = make([]int, 4)

func hasCycle(u int) bool {
	state[u] = 1
	for _, v := range graph[u] {
		if state[v] == 1 {
			return true
		}
		if state[v] == 0 && hasCycle(v) {
			return true
		}
	}
	return false
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Hasil hasCycle(0)", en: "Result of hasCycle(0)" },
        options: [
          { id: "true, walaupun tidak ada cycle", en: "true, although there is no cycle" },
          { id: "false", en: "false" },
          { id: "Rekursi tidak berhenti", en: "The recursion never stops" },
        ],
      },
      {
        prompt: { id: "Status vertex yang semua neighbornya sudah selesai pada kode ini", en: "State of a vertex whose neighbors are all done, in this code" },
        options: [
          { id: "0", en: "0" },
          { id: "1", en: "1" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: { id: "Vertex 2 dicapai lewat 1, lalu lagi lewat 3. Panggilan pertamanya sudah selesai, tetapi statusnya masih 1, sehingga terlihat seperti vertex di jalur aktif. Tambahkan state[u] = 2 sebelum return false.", en: "Vertex 2 is reached through 1 and again through 3. Its first call has ended, but its state is still 1, so it looks like a vertex on the active path. Add state[u] = 2 before return false." },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "go-dfs-2-fix-is-tree",
    prompt: { id: "isTree(graph) harus mengembalikan true jika graph tidak berarah ini adalah tree. graph punya minimal 1 dan paling banyak 100 vertex, tanpa edge ganda dan tanpa edge ke diri sendiri. Kode ini salah, perbaiki.", en: "isTree(graph) should return true when this undirected graph is a tree. graph has at least 1 and at most 100 vertices, with no repeated edges and no edge to itself. This code is wrong, fix it." },
    starter: `func isTree(graph [][]int) bool {
	seen := make([]bool, len(graph))
	var hasCycle func(u int, parent int) bool
	hasCycle = func(u int, parent int) bool {
		seen[u] = true
		for _, v := range graph[u] {
			if v == parent {
				continue
			}
			if seen[v] || hasCycle(v, u) {
				return true
			}
		}
		return false
	}
	return !hasCycle(0, -1)
}`,
    solution: `func isTree(graph [][]int) bool {
	seen := make([]bool, len(graph))
	var hasCycle func(u int, parent int) bool
	hasCycle = func(u int, parent int) bool {
		seen[u] = true
		for _, v := range graph[u] {
			if v == parent {
				continue
			}
			if seen[v] || hasCycle(v, u) {
				return true
			}
		}
		return false
	}
	if hasCycle(0, -1) {
		return false
	}
	for _, reached := range seen {
		if !reached {
			return false
		}
	}
	return true
}`,
    explanation: { id: "Tree harus tanpa cycle dan juga terhubung. Kode lama hanya memeriksa bagian yang tersambung ke vertex 0. Setelah DFS, pastikan semua vertex sudah dikunjungi.", en: "A tree must have no cycle and must also be connected. The old code only checks the part linked to vertex 0. After the DFS, make sure every vertex was visited." },
    task: {
      type: "code",
      tests: [
        { call: "isTree([][]int{{1, 2}, {0}, {0}})", expected: "true" },
        { call: "isTree([][]int{{1}, {0}, {}})", expected: "false" },
        { call: "isTree([][]int{{}})", expected: "true", hidden: true },
        { call: "isTree([][]int{{1, 2}, {0, 2}, {0, 1}})", expected: "false", hidden: true },
        { call: "isTree([][]int{{}, {2}, {1}})", expected: "false", hidden: true },
        { call: "isTree([][]int{{1}, {0, 2}, {1, 3}, {2}})", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-dfs-2-sizes",
    prompt: { id: "graph adalah adjacency list tidak berarah dengan paling banyak 100 vertex. Tulis componentSizes(graph) yang mengembalikan ukuran setiap connected component, diurutkan menurut vertex bernomor terkecil di tiap component. Graph kosong memberi hasil kosong.", en: "graph is an undirected adjacency list with at most 100 vertices. Write componentSizes(graph), which returns the size of every connected component, ordered by the smallest numbered vertex of each component. An empty graph gives an empty result." },
    starter: `func componentSizes(graph [][]int) []int {
	return nil
}`,
    solution: `func componentSizes(graph [][]int) []int {
	seen := make([]bool, len(graph))
	var size func(u int) int
	size = func(u int) int {
		seen[u] = true
		total := 1
		for _, v := range graph[u] {
			if !seen[v] {
				total += size(v)
			}
		}
		return total
	}
	sizes := []int{}
	for u := range len(graph) {
		if !seen[u] {
			sizes = append(sizes, size(u))
		}
	}
	return sizes
}`,
    explanation: { id: "Loop vertex dari 0 ke atas dan mulai DFS hanya dari yang belum dikunjungi, sehingga urutan hasil sudah benar tanpa diurutkan. Ukuran component adalah 1 ditambah hasil semua panggilan anaknya.", en: "Loop over the vertices from 0 upward and start a DFS only at unvisited ones, so the order is right without sorting. The size of a component is 1 plus what all the child calls return." },
    task: {
      type: "code",
      tests: [
        { call: "componentSizes([][]int{{2}, {}, {0}})", expected: "[]int{2, 1}" },
        { call: "componentSizes([][]int{{}, {2, 3}, {1}, {1}})", expected: "[]int{1, 3}" },
        { call: "componentSizes([][]int{})", expected: "[]int{}", hidden: true },
        { call: "componentSizes([][]int{{1, 2}, {0, 2}, {0, 1}})", expected: "[]int{3}", hidden: true },
        { call: "componentSizes([][]int{{3}, {2}, {1}, {0}, {}})", expected: "[]int{2, 2, 1}", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-dfs-2-safe",
    prompt: { id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex. Sebuah vertex disebut aman jika tidak ada jalur dari vertex itu yang bisa masuk ke cycle. Tulis safeVertices(graph) yang mengembalikan semua vertex aman, urut dari nomor terkecil.", en: "graph is a directed adjacency list with at most 100 vertices. A vertex is safe when no path from it can enter a cycle. Write safeVertices(graph), which returns all safe vertices, from the smallest number." },
    starter: `func safeVertices(graph [][]int) []int {
	return nil
}`,
    solution: `func safeVertices(graph [][]int) []int {
	state := make([]int, len(graph))
	var safe func(u int) bool
	safe = func(u int) bool {
		if state[u] != 0 {
			return state[u] == 2
		}
		state[u] = 1
		for _, v := range graph[u] {
			if !safe(v) {
				return false
			}
		}
		state[u] = 2
		return true
	}
	result := []int{}
	for u := range len(graph) {
		if safe(u) {
			result = append(result, u)
		}
	}
	return result
}`,
    explanation: { id: "Pakai tiga status. Vertex aman hanya jika semua neighbornya aman, lalu statusnya menjadi 2. Vertex yang gagal dibiarkan berstatus 1, sehingga siapa pun yang menuju ke sana juga gagal. Vertex yang hanya menuju cycle, tanpa berada di dalamnya, juga tidak aman.", en: "Use three states. A vertex is safe only when all its neighbors are safe, and then its state becomes 2. A failed vertex stays in state 1, so anything leading there fails too. A vertex that only leads into a cycle, without being on it, is not safe either." },
    task: {
      type: "code",
      tests: [
        { call: "safeVertices([][]int{{1}, {2}, {}})", expected: "[]int{0, 1, 2}" },
        { call: "safeVertices([][]int{{1}, {0}, {}})", expected: "[]int{2}" },
        { call: "safeVertices([][]int{})", expected: "[]int{}", hidden: true },
        { call: "safeVertices([][]int{{1, 3}, {2}, {1}, {}})", expected: "[]int{3}", hidden: true },
        { call: "safeVertices([][]int{{0}, {}, {0, 1}})", expected: "[]int{1}", hidden: true },
        { call: "safeVertices([][]int{{1, 2}, {3}, {3}, {}})", expected: "[]int{0, 1, 2, 3}", hidden: true },
      ],
    },
  },
];

export const dfs2: LevelContent = {
  lesson: {
    level: "dfs-2",
    sections: [
      {
        title: { id: "Pulau-pulau dalam graph", en: "Islands inside a graph" },
        body: {
          id: "Bayangkan gugusan pulau. Di satu pulau kamu bisa berjalan ke mana saja, tetapi tidak ada jembatan ke pulau lain. Pada graph tidak berarah, setiap pulau seperti itu disebut connected component.\n\nSatu DFS menandai tepat satu component. Jadi loop semua vertex, dan setiap kali bertemu vertex yang belum ditandai, tambah hitungan lalu jalankan DFS dari sana. Totalnya tetap O(V + E).",
          en: "Imagine a group of islands. On one island you can walk anywhere, but no bridge leads to another. In an undirected graph, each such island is called a connected component.\n\nOne DFS marks exactly one component. So loop over all vertices, and every time you meet an unmarked one, add to the count and run a DFS from there. The total is still O(V + E).",
        },
      },
      {
        title: { id: "Menghitung component", en: "Counting components" },
        body: {
          id: "Di program ini ada empat vertex. DFS dari 0 menandai 0 dan 1. Vertex 1 dilewati. Vertex 2 belum ditandai, jadi hitungan bertambah dan 2 serta 3 ditandai. Hasilnya 2.\n\n`visit` adalah closure yang rekursif, jadi variabelnya dideklarasikan dulu dengan `var visit func(u int)`. Ia memakai `graph` dan `seen` milik `main`, sehingga tanda yang ia buat terlihat di loop.",
          en: "This program has four vertices. The DFS from 0 marks 0 and 1. Vertex 1 is skipped. Vertex 2 is not marked, so the count goes up and 2 and 3 are marked. The result is 2.\n\n`visit` is a recursive closure, so its variable is declared first with `var visit func(u int)`. It uses `graph` and `seen` from `main`, so the marks it makes are visible in the loop.",
        },
        code: `package main

import "fmt"

func main() {
	graph := [][]int{{1}, {0}, {3}, {2}}
	seen := make([]bool, 4)
	var visit func(u int)
	visit = func(u int) {
		seen[u] = true
		for _, v := range graph[u] {
			if !seen[v] {
				visit(v)
			}
		}
	}
	count := 0
	for u := range graph {
		if !seen[u] {
			count++
			visit(u)
		}
	}
	fmt.Println(count)
}`,
      },
      {
        title: { id: "Cycle pada graph tidak berarah", en: "Cycles in undirected graphs" },
        body: {
          id: "Edge tidak berarah tercatat dua arah. Dari `v` kamu selalu melihat vertex asalmu, dan itu bukan cycle. Kirim vertex asal sebagai parameter `parent`.\n\nKalau kamu melihat neighbor yang sudah ditandai dan bukan `parent`, ada cycle. Ini berlaku untuk graph tanpa edge ganda.",
          en: "An undirected edge is recorded in both directions. From `v` you always see the vertex you came from, and that is not a cycle. Pass that vertex as a parameter named `parent`.\n\nIf you see a marked neighbor that is not `parent`, there is a cycle. This holds for graphs without repeated edges.",
        },
      },
      {
        title: { id: "Cycle pada graph berarah", en: "Cycles in directed graphs" },
        body: {
          id: "Pada graph berarah, pernah dikunjungi saja belum cukup. Pada edge 0 -> 1, 0 -> 2, 1 -> 2, vertex 2 dicapai dua kali tanpa ada jalan kembali.\n\nPakai tiga status di slice `state`. 0 berarti belum, 1 berarti aktif di call stack, 2 berarti selesai. Ubah menjadi 1 saat masuk dan 2 saat keluar. Edge ke vertex berstatus 1 berarti jalurmu kembali ke dirinya sendiri: cycle. Edge ke vertex berstatus 2 aman.",
          en: "In a directed graph, having visited a vertex is not enough. With the edges 0 -> 1, 0 -> 2, 1 -> 2, vertex 2 is reached twice with no way back.\n\nUse three states in a slice `state`. 0 means new, 1 means active on the call stack, 2 means finished. Set 1 on entry and 2 on exit. An edge to a vertex in state 1 means your path returns to itself: a cycle. An edge to a vertex in state 2 is safe.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Berarah atau tidak? Itu menentukan cara mendeteksi cycle. Sudahkah DFS dimulai dari setiap vertex yang belum ditandai? Sudahkah status diubah menjadi selesai sebelum `return false`? Uji graph kosong, vertex terpisah, edge ke diri sendiri, dan cycle yang jauh dari vertex 0.\n\nUntuk melacak cycle pada graph berarah, tulis slice status setelah setiap masuk dan keluar. Vertex berstatus 1 selalu membentuk satu jalur dari awal DFS sampai posisimu sekarang.\n\nItu sebabnya edge ke vertex berstatus 1 pasti menutup lingkaran. Kalau kamu lupa mengubah status menjadi 2, cabang lain yang bertemu di vertex yang sama akan salah dilaporkan sebagai cycle. Coba buktikan sendiri dengan empat vertex berbentuk belah ketupat.",
          en: "Directed or not? That decides how to detect a cycle. Is a DFS started from every unmarked vertex? Is the state set to finished before `return false`? Test an empty graph, isolated vertices, an edge to itself and a cycle far from vertex 0.\n\nTo trace a cycle search on a directed graph, write down the state slice after every entry and exit. The vertices in state 1 always form one path from the start of the DFS to where you are now.\n\nThat is why an edge to a vertex in state 1 surely closes a loop. If you forget to set the state to 2, two branches meeting at the same vertex are wrongly reported as a cycle. Try it yourself with four vertices shaped like a diamond.",
        },
      },
    ],
  },
  questions,
};

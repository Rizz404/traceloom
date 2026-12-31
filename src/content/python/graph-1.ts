import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "graph-1" };

const questions: Question[] = [
  {
    ...base,
    id: "python-graph-1-build-trace",
    prompt: {
      id: "Edge pada graph ini tidak berarah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "The edges of this graph are undirected. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    explanation: {
      id: "Setiap edge tidak berarah dicatat dua kali: v masuk ke list u, dan u masuk ke list v. Urutan neighbor mengikuti urutan edge diproses, jadi list vertex 0 adalah [2, 1].",
      en: "Every undirected edge is recorded twice: v goes into the list of u, and u goes into the list of v. Neighbor order follows the order in which edges are processed, so the list of vertex 0 is [2, 1].",
    },
    task: {
      type: "trace",
      code: `edges = [(0, 2), (1, 2), (0, 1)]
graph = [[], [], []]
for u, v in edges:
    graph[u].append(v)
    graph[v].append(u)
print(graph)`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["graph"] },
        { line: 5, visit: 2, variables: ["graph"] },
        { line: 5, visit: 3, variables: ["graph"] },
      ],
    },
  },
  {
    ...base,
    id: "python-graph-1-degrees",
    prompt: {
      id: "Graph berarah dengan vertex 0 sampai 3 punya edge 2 -> 0, 2 -> 3, 3 -> 0, dan 1 -> 3. Out-degree adalah jumlah edge yang keluar, in-degree jumlah edge yang masuk.",
      en: "A directed graph with vertices 0 to 3 has the edges 2 -> 0, 2 -> 3, 3 -> 0 and 1 -> 3. Out-degree is the number of edges leaving, in-degree the number of edges arriving.",
    },
    choices: [
      {
        prompt: { id: "Out-degree vertex 2", en: "Out-degree of vertex 2" },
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
          { id: "Hanya 2", en: "Only 2" },
          { id: "1 dan 2", en: "1 and 2" },
        ],
      },
    ],
    explanation: {
      id: "Dari 2 keluar dua edge, ke 0 dan ke 3. Tidak ada edge yang menuju 1 atau 2, jadi keduanya punya in-degree 0. Arah edge penting: 2 -> 0 tidak berarti ada jalan dari 0 ke 2.",
      en: "Two edges leave 2, to 0 and to 3. No edge points at 1 or 2, so both have in-degree 0. Direction matters: 2 -> 0 does not mean there is a way from 0 to 2.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "python-graph-1-build",
    prompt: {
      id: "Tulis build_graph(n, edges) yang mengembalikan adjacency list (list berisi list) untuk graph tidak berarah dengan vertex 0 sampai n - 1. Setiap edge [u, v] menambahkan v ke list u, lalu u ke list v, sesuai urutan edges. Tidak ada edge ganda atau edge dari vertex ke dirinya sendiri. Vertex tanpa edge tetap punya list kosong.",
      en: "Write build_graph(n, edges), which returns the adjacency list (a list of lists) of an undirected graph with vertices 0 to n - 1. Each edge [u, v] adds v to the list of u, then u to the list of v, in the order of edges. There are no repeated edges and no edge from a vertex to itself. A vertex without edges still has an empty list.",
    },
    starter: `def build_graph(n, edges):
    pass`,
    solution: `def build_graph(n, edges):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    return graph`,
    explanation: {
      id: "Buat n list kosong yang terpisah dengan [[] for _ in range(n)], baru isi dari edges. [[]] * n salah, karena semua posisinya menunjuk list yang sama. Kalau list hanya dibuat saat vertex muncul di edge, vertex yang terpisah akan hilang.",
      en: "Create n separate empty lists with [[] for _ in range(n)], then fill them from edges. [[]] * n is wrong, because every position refers to the same list. If a list is made only when a vertex shows up in an edge, an isolated vertex goes missing.",
    },
    task: {
      type: "code",
      tests: [
        { call: "build_graph(3, [[0, 1], [1, 2]])", expected: "[[1], [0, 2], [1]]" },
        { call: "build_graph(2, [])", expected: "[[], []]" },
        { call: "build_graph(0, [])", expected: "[]", hidden: true },
        { call: "build_graph(4, [[3, 1], [3, 0]])", expected: "[[3], [3], [], [1, 0]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-graph-1-matrix",
    prompt: {
      id: "Graph ini berarah, dan matrix[u][v] bernilai 1 jika ada edge u -> v. Tulis semua output program, satu baris per print().",
      en: "This graph is directed, and matrix[u][v] is 1 when there is an edge u -> v. Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Edge berarah hanya mengisi satu sel, jadi matrix[0][2] adalah 1 tetapi matrix[2][0] tetap 0. Baris 1 mencatat edge ke 0 dan ke 2, sedangkan baris 2 hanya mencatat edge 2 -> 1.",
      en: "A directed edge fills only one cell, so matrix[0][2] is 1 while matrix[2][0] stays 0. Row 1 records the edges to 0 and to 2, and row 2 records only the edge 2 -> 1.",
    },
    task: {
      type: "output",
      code: `matrix = [[0] * 3 for _ in range(3)]
edges = [(0, 2), (2, 1), (1, 0), (1, 2)]
for u, v in edges:
    matrix[u][v] = 1
print(matrix[0][2], matrix[2][0])
print(matrix[1])
print(matrix[2])`,
    },
  },
  {
    ...base,
    id: "python-graph-1-complete",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap vertex terhubung ke n - 1 vertex lain, jadi list neighbor berisi n(n - 1) entri, dan 42 untuk n = 7. Jumlah edge tidak berarahnya hanya setengahnya, karena tiap edge tercatat dua kali.",
      en: "Every vertex is linked to the other n - 1, so the neighbor lists hold n(n - 1) entries, 42 for n = 7. The number of undirected edges is only half of that, because each edge is recorded twice.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    graph = [[] for _ in range(n)]
    for u in range(n):
        for v in range(n):
            if u != v:
                graph[u].append(v)
    for neighbors in graph:
        for v in neighbors:
            print(v)`,
      call: "work(n)",
      n: 7,
      formula: "n(n-1)",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "python-graph-1-in-degrees",
    prompt: {
      id: "Edge [u, v] berarah dari u ke v, dengan vertex 0 sampai n - 1. Tulis in_degrees(n, edges) yang mengembalikan list sepanjang n, berisi jumlah edge yang masuk ke setiap vertex.",
      en: "An edge [u, v] points from u to v, with vertices 0 to n - 1. Write in_degrees(n, edges), which returns a list of length n holding the number of edges arriving at each vertex.",
    },
    starter: `def in_degrees(n, edges):
    pass`,
    solution: `def in_degrees(n, edges):
    degrees = [0] * n
    for u, v in edges:
        degrees[v] += 1
    return degrees`,
    explanation: {
      id: "Hanya ujung tujuan v yang bertambah. Kalau u ikut ditambah, yang dihitung adalah degree graph tidak berarah. Semua vertex harus mulai dari 0, termasuk yang tidak punya edge. [0] * n aman di sini karena angka tidak bisa diubah di tempat.",
      en: "Only the target v goes up. Adding to u as well would count the degree of an undirected graph. Every vertex must start at 0, including those without edges. [0] * n is safe here, because numbers cannot be changed in place.",
    },
    task: {
      type: "code",
      tests: [
        { call: "in_degrees(3, [[0, 1], [2, 1]])", expected: "[0, 2, 0]" },
        { call: "in_degrees(2, [[0, 1], [1, 0]])", expected: "[1, 1]" },
        { call: "in_degrees(0, [])", expected: "[]", hidden: true },
        { call: "in_degrees(3, [])", expected: "[0, 0, 0]", hidden: true },
        { call: "in_degrees(4, [[3, 0], [2, 0], [1, 0]])", expected: "[3, 0, 0, 0]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-graph-1-tree",
    prompt: {
      id: "Tiga graph tidak berarah, masing-masing punya vertex 0 sampai 3. Tiap baris adalah list edge satu graph.",
      en: "Three undirected graphs, each with vertices 0 to 3. Each line is the edge list of one graph.",
    },
    code: `a = [(0, 2), (1, 3)]
b = [(1, 2), (2, 0), (0, 1)]
c = [(1, 0), (1, 2), (1, 3)]`,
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
        prompt: { id: "Graph yang vertex 3-nya tidak punya edge", en: "The graph where vertex 3 has no edge" },
        options: [
          { id: "b", en: "b" },
          { id: "c", en: "c" },
          { id: "a", en: "a" },
        ],
      },
    ],
    explanation: {
      id: "Tree harus terhubung semua dan tanpa cycle, dan hanya c yang memenuhi keduanya. b punya cycle 0, 1, 2 dan vertex 3 terpisah. a tidak punya cycle, tetapi terdiri dari dua bagian, jadi bukan tree.",
      en: "A tree must be fully connected and have no cycle, and only c does both. b has the cycle 0, 1, 2 and vertex 3 stands apart. a has no cycle, but it has two parts, so it is not a tree.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "python-graph-1-star-degrees",
    prompt: {
      id: "Graph ini tidak berarah. Tulis semua output program, satu baris per print().",
      en: "This graph is undirected. Write everything the program prints, one line per print().",
    },
    ...varying(
      [7, 2],
      (int) => [int(4, 9), int(0, 3)],
      ([n, hub]) => ({
        explanation: {
          id: `hub terhubung ke semua vertex lain, jadi degree-nya ${n - 1}. Vertex setelahnya hanya punya satu edge, yaitu ke hub. Jumlah panjang semua list adalah ${2 * n - 2}, dua kali banyaknya edge (${n - 1}), karena tiap edge tercatat di dua list.`,
          en: `hub is linked to every other vertex, so its degree is ${n - 1}. The vertex after it has a single edge, to hub. The lengths of all lists add up to ${2 * n - 2}, twice the number of edges (${n - 1}), because every edge is recorded in two lists.`,
        },
        task: {
          type: "output",
          code: `n = ${n}
hub = ${hub}
graph = [[] for _ in range(n)]
for v in range(n):
    if v != hub:
        graph[hub].append(v)
        graph[v].append(hub)
total = 0
for neighbors in graph:
    total += len(neighbors)
print(len(graph[hub]))
print(len(graph[(hub + 1) % n]))
print(total)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-graph-1-matrix-neighbors",
    prompt: {
      id: "Graph tidak berarah ini disimpan sebagai adjacency matrix. Tulis semua output program, satu baris per print().",
      en: "This undirected graph is stored as an adjacency matrix. Write everything the program prints, one line per print().",
    },
    ...varying(
      [6, 5, 3],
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
          code: `n = ${n}
matrix = [[0] * n for _ in range(n)]
for v in [${first}, ${second}]:
    matrix[0][v] = 1
    matrix[v][0] = 1
checks = 0
for v in range(n):
    checks += 1
    if matrix[0][v] == 1:
        print(v)
print("checks", checks)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-graph-1-names",
    prompt: {
      id: "Vertex graph tidak berarah ini adalah nama orang, disimpan dalam dict. Tulis semua output program, satu baris per print().",
      en: "The vertices of this undirected graph are names of people, kept in a dict. Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "List rani berisi tono lalu sari, mengikuti urutan edge, dan print list string memakai tanda kutip. umar didaftarkan tanpa edge, jadi list-nya ada tetapi kosong. vina tidak pernah didaftarkan, jadi hasil in adalah False. Vertex tanpa teman berbeda dengan vertex yang tidak ada.",
      en: "The list of rani holds tono and then sari, following the order of the edges, and printing a list of strings shows quotes. umar was added without an edge, so the list exists but is empty. vina was never added, so in gives False. A vertex without friends is not the same as a missing vertex.",
    },
    task: {
      type: "output",
      code: `graph = {}
for name in ["rani", "sari", "tono", "umar"]:
    graph[name] = []
edges = [("tono", "rani"), ("rani", "sari")]
for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)
print(graph["rani"])
print(len(graph["umar"]))
print("umar" in graph, "vina" in graph)`,
    },
  },
  {
    ...base,
    id: "python-graph-1-weighted",
    prompt: {
      id: "Graph berarah berbobot: tiap neighbor disimpan sebagai (neighbor, bobot). Program mencari neighbor termurah dari vertex 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "A directed weighted graph: each neighbor is stored as (neighbor, weight). The program looks for the cheapest neighbor of vertex 0. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [8, 3, 6],
      (int) => [int(5, 9), int(1, 4), int(5, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Angka pertama di pasangan adalah vertex, angka kedua bobot edge. Neighbor 1 menjadi yang termurah dengan bobot ${a}, lalu neighbor 2 menggantinya dengan ${b}. Bobot ke neighbor 3 (${c}) tidak lebih kecil, jadi tidak ada yang berubah.`,
          en: `The first number of a pair is the vertex, the second the weight of the edge. Neighbor 1 becomes the cheapest with weight ${a}, then neighbor 2 replaces it with ${b}. The weight to neighbor 3 (${c}) is not smaller, so nothing changes.`,
        },
        task: {
          type: "trace",
          code: `graph = [[(1, ${a}), (2, ${b}), (3, ${c})], [], [], []]
best = -1
lowest = 100
checked = 0
for v, weight in graph[0]:
    if weight < lowest:
        best = v
        lowest = weight
    checked += 1
print(best, lowest)`,
          checkpoints: [
            { line: 9, visit: 1, variables: ["best", "lowest"] },
            { line: 9, visit: 2, variables: ["best", "lowest"] },
            { line: 9, visit: 3, variables: ["best", "lowest"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-graph-1-reverse-trace",
    prompt: {
      id: "Program ini membalik arah semua edge dari sebuah graph berarah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list bersarang seperti [[1], []].",
      en: "This program reverses every edge of a directed graph. Fill in the variables right after the given line has run. Write a nested list like [[1], []].",
    },
    explanation: {
      id: "Edge u -> v menjadi v -> u, jadi yang ditambah adalah list v dengan isi u. reversed_graph[1] akhirnya berisi 0, 2, dan 3, yaitu semua vertex yang menunjuk 1. Tidak ada yang menunjuk 0, jadi list-nya tetap kosong.",
      en: "The edge u -> v becomes v -> u, so u is added to the list of v. reversed_graph[1] ends up with 0, 2 and 3, all the vertices that point at 1. Nothing points at 0, so its list stays empty.",
    },
    task: {
      type: "trace",
      code: `graph = [[3, 1], [], [1], [1]]
reversed_graph = [[], [], [], []]
for u in range(len(graph)):
    for v in graph[u]:
        reversed_graph[v].append(u)
print(reversed_graph)`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["reversed_graph"] },
        { line: 5, visit: 3, variables: ["reversed_graph"] },
        { line: 5, visit: 4, variables: ["reversed_graph"] },
      ],
    },
  },
  {
    ...base,
    id: "python-graph-1-memory",
    prompt: {
      id: "Sebuah graph tidak berarah punya 500 vertex dan 800 edge.",
      en: "An undirected graph has 500 vertices and 800 edges.",
    },
    choices: [
      {
        prompt: { id: "Banyak sel pada adjacency matrix", en: "Number of cells in the adjacency matrix" },
        options: [
          { id: "250000", en: "250000" },
          { id: "1600", en: "1600" },
          { id: "800", en: "800" },
        ],
      },
      {
        prompt: { id: "Total entri neighbor di semua adjacency list", en: "Total neighbor entries in all adjacency lists" },
        options: [
          { id: "800", en: "800" },
          { id: "1600", en: "1600" },
          { id: "250000", en: "250000" },
        ],
      },
    ],
    explanation: {
      id: "Matrix selalu berukuran V kali V, yaitu 500 kali 500, berapa pun edge-nya. Adjacency list mencatat setiap edge tidak berarah dua kali, jadi ada 1600 entri. Untuk graph yang jarang edge-nya, list jauh lebih hemat.",
      en: "A matrix is always V by V, 500 times 500, however many edges there are. Adjacency lists record every undirected edge twice, so there are 1600 entries. For a graph with few edges, lists are far smaller.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "python-graph-1-fix-max-degree",
    prompt: {
      id: "max_degree_vertex(graph) harus mengembalikan vertex dengan neighbor terbanyak pada graph tidak berarah. Jika seri, ambil nomor terkecil. Jika graph tidak punya vertex, kembalikan -1. Kode ini salah, perbaiki.",
      en: "max_degree_vertex(graph) should return the vertex with the most neighbors in an undirected graph. On a tie, take the smallest number. If the graph has no vertex, return -1. This code is wrong, fix it.",
    },
    starter: `def max_degree_vertex(graph):
    best = -1
    most = -1
    for u in range(len(graph)):
        for v in graph[u]:
            if v > most:
                most = v
                best = u
    return best`,
    solution: `def max_degree_vertex(graph):
    best = -1
    most = -1
    for u in range(len(graph)):
        if len(graph[u]) > most:
            most = len(graph[u])
            best = u
    return best`,
    explanation: {
      id: "Degree adalah panjang list neighbor, bukan nomor neighbor yang terbesar. Kode lama membandingkan nomor vertex. Pakai > agar saat seri vertex yang lebih awal tetap dipilih, dan mulai dari -1 agar vertex tanpa edge pun bisa terpilih.",
      en: "The degree is the length of the neighbor list, not the largest neighbor number. The old code compared vertex numbers. Use > so the earlier vertex stays on a tie, and start from -1 so that even a vertex without edges can be chosen.",
    },
    task: {
      type: "code",
      tests: [
        { call: "max_degree_vertex([[1], [0, 2], [1]])", expected: "1" },
        { call: "max_degree_vertex([[2, 1], [0, 3], [0], [1]])", expected: "0" },
        { call: "max_degree_vertex([])", expected: "-1", hidden: true },
        { call: "max_degree_vertex([[], []])", expected: "0", hidden: true },
        { call: "max_degree_vertex([[3], [3], [3], [0, 1, 2]])", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-graph-1-matrix-to-list",
    prompt: {
      id: "matrix adalah adjacency matrix berarah berukuran n kali n, dengan n paling banyak 50. Tulis matrix_to_list(matrix) yang mengembalikan adjacency list-nya, dengan neighbor urut dari nomor terkecil. Nilai 1 di matrix[u][u] berarti u ada di list-nya sendiri.",
      en: "matrix is a directed adjacency matrix of size n by n, with n at most 50. Write matrix_to_list(matrix), which returns its adjacency list, with neighbors ordered from the smallest number. A 1 at matrix[u][u] means u is in its own list.",
    },
    starter: `def matrix_to_list(matrix):
    pass`,
    solution: `def matrix_to_list(matrix):
    graph = []
    for u in range(len(matrix)):
        graph.append([])
        for v in range(len(matrix)):
            if matrix[u][v] == 1:
                graph[u].append(v)
    return graph`,
    explanation: {
      id: "Baris u berisi edge yang keluar dari u, dan yang disimpan adalah nomor kolom v, bukan isi selnya. Seluruh baris harus dibaca, karena graph berarah: hanya memeriksa setengah matrix akan kehilangan edge.",
      en: "Row u holds the edges leaving u, and what you store is the column number v, not the value of the cell. The whole row must be read, because the graph is directed: checking only half the matrix loses edges.",
    },
    task: {
      type: "code",
      tests: [
        { call: "matrix_to_list([[0, 1, 1], [0, 0, 0], [0, 1, 0]])", expected: "[[1, 2], [], [1]]" },
        { call: "matrix_to_list([[0, 0], [1, 0]])", expected: "[[], [0]]" },
        { call: "matrix_to_list([])", expected: "[]", hidden: true },
        { call: "matrix_to_list([[1]])", expected: "[[0]]", hidden: true },
        { call: "matrix_to_list([[0, 0, 0], [0, 0, 0], [0, 0, 0]])", expected: "[[], [], []]", hidden: true },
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
          id: "Cara paling umum menyimpan graph adalah adjacency list: untuk setiap vertex, simpan list neighbornya. Di program ini `graph[u]` adalah list neighbor vertex `u`. Kalau nama vertex bukan angka, pakai dict dengan nama sebagai key.\n\n`[[] for _ in range(4)]` membuat empat list kosong yang terpisah, supaya vertex tanpa edge tetap ada. Jangan pakai `[[]] * 4`: itu empat referensi ke satu list yang sama. Di dalam loop, satu edge dicatat dua kali karena edge tidak berarah. Untuk edge berarah, cukup `graph[u].append(v)`.\n\nHasilnya, list vertex 0 berisi 1 dan 2, sedangkan list vertex 3 kosong.",
          en: "The most common way to store a graph is an adjacency list: for every vertex, keep the list of its neighbors. In this program `graph[u]` is the neighbor list of vertex `u`. When vertex names are not numbers, use a dict with the names as keys.\n\n`[[] for _ in range(4)]` creates four separate empty lists, so a vertex without edges still exists. Do not use `[[]] * 4`: that is four references to one single list. Inside the loop, one edge is recorded twice because it is undirected. For a directed edge, `graph[u].append(v)` is enough.\n\nAs a result, the list of vertex 0 holds 1 and 2, while the list of vertex 3 is empty.",
        },
        code: `edges = [(0, 1), (0, 2)]
graph = [[] for _ in range(4)]
for u, v in edges:
    graph[u].append(v)
    graph[v].append(u)
print(graph)`,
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

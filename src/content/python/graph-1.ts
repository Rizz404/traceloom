import type { LevelContent, Question } from "../types";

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

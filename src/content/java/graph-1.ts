import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "graph-1" };

const questions: Question[] = [
  {
    ...base,
    id: "java-graph-1-build-trace",
    prompt: {
      id: "Edge pada graph ini tidak berarah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "The edges of this graph are undirected. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    explanation: {
      id: "Setiap edge tidak berarah dicatat dua kali: v masuk ke list u, dan u masuk ke list v. Urutan neighbor mengikuti urutan edge diproses, jadi list vertex 1 adalah [2, 0].",
      en: "Every undirected edge is recorded twice: v goes into the list of u, and u goes into the list of v. Neighbor order follows the order in which edges are processed, so the list of vertex 1 is [2, 0].",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] edges = {{1, 2}, {0, 2}, {1, 0}};
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < 3; i++) {
        graph.add(new ArrayList<>());
    }
    for (int[] edge : edges) {
        int u = edge[0];
        int v = edge[1];
        graph.get(u).add(v);
        graph.get(v).add(u);
    }
    IO.println(graph);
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
    id: "java-graph-1-degrees",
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
    id: "java-graph-1-build",
    prompt: {
      id: "Tulis buildGraph(n, edges) yang mengembalikan adjacency list (List berisi List) untuk graph tidak berarah dengan vertex 0 sampai n - 1, dengan n paling banyak 100. Setiap edge {u, v} menambahkan v ke list u, lalu u ke list v, sesuai urutan edges. Tidak ada edge ganda atau edge dari vertex ke dirinya sendiri. Vertex tanpa edge tetap punya list kosong.",
      en: "Write buildGraph(n, edges), which returns the adjacency list (a List of Lists) of an undirected graph with vertices 0 to n - 1, with n at most 100. Each edge {u, v} adds v to the list of u, then u to the list of v, in the order of edges. There are no repeated edges and no edge from a vertex to itself. A vertex without edges still has an empty list.",
    },
    starter: `List<List<Integer>> buildGraph(int n, int[][] edges) {
    return new ArrayList<>();
}`,
    solution: `List<List<Integer>> buildGraph(int n, int[][] edges) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        graph.add(new ArrayList<>());
    }
    for (int[] edge : edges) {
        graph.get(edge[0]).add(edge[1]);
        graph.get(edge[1]).add(edge[0]);
    }
    return graph;
}`,
    explanation: {
      id: "Buat n list kosong yang terpisah dengan memanggil new ArrayList<>() di setiap putaran, baru isi dari edges. Menambahkan satu list yang sama n kali salah, karena semua posisinya menunjuk list itu. Kalau list hanya dibuat saat vertex muncul di edge, vertex yang terpisah akan hilang.",
      en: "Create n separate empty lists by calling new ArrayList<>() in every round, then fill them from edges. Adding one and the same list n times is wrong, because every position refers to it. If a list is made only when a vertex shows up in an edge, an isolated vertex goes missing.",
    },
    task: {
      type: "code",
      tests: [
        { call: "buildGraph(3, new int[][]{{0, 1}, {1, 2}})", expected: "List.of(List.of(1), List.of(0, 2), List.of(1))" },
        { call: "buildGraph(2, new int[][]{})", expected: "List.of(List.of(), List.of())" },
        { call: "buildGraph(0, new int[][]{})", expected: "List.of()", hidden: true },
        { call: "buildGraph(4, new int[][]{{3, 1}, {3, 0}})", expected: "List.of(List.of(3), List.of(3), List.of(), List.of(1, 0))", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-graph-1-matrix",
    prompt: {
      id: "Graph ini berarah, dan matrix[u][v] bernilai 1 jika ada edge u -> v. Tulis semua output program, satu baris per IO.println().",
      en: "This graph is directed, and matrix[u][v] is 1 when there is an edge u -> v. Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "new int[3][3] berisi 0 semua. Edge berarah hanya mengisi satu sel, jadi matrix[1][0] adalah 1 tetapi matrix[0][1] tetap 0. Baris 2 mencatat edge ke 0 dan ke 1, sedangkan baris 0 hanya mencatat edge 0 -> 2.",
      en: "new int[3][3] is filled with 0. A directed edge fills only one cell, so matrix[1][0] is 1 while matrix[0][1] stays 0. Row 2 records the edges to 0 and to 1, and row 0 records only the edge 0 -> 2.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[][] matrix = new int[3][3];
    int[][] edges = {{1, 0}, {0, 2}, {2, 0}, {2, 1}};
    for (int[] edge : edges) {
        matrix[edge[0]][edge[1]] = 1;
    }
    IO.println(matrix[1][0] + " " + matrix[0][1]);
    IO.println(Arrays.toString(matrix[2]));
    IO.println(Arrays.toString(matrix[0]));
}`,
    },
  },
  {
    ...base,
    id: "java-graph-1-complete",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap vertex terhubung ke n - 1 vertex lain, jadi list neighbor berisi n(n - 1) entri, dan 56 untuk n = 8. Jumlah edge tidak berarahnya hanya setengahnya, karena tiap edge tercatat dua kali.",
      en: "Every vertex is linked to the other n - 1, so the neighbor lists hold n(n - 1) entries, 56 for n = 8. The number of undirected edges is only half of that, because each edge is recorded twice.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int u = 0; u < n; u++) {
        graph.add(new ArrayList<>());
        for (int v = 0; v < n; v++) {
            if (u != v) graph.get(u).add(v);
        }
    }
    for (List<Integer> neighbors : graph) {
        for (int v : neighbors) {
            IO.println(v);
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
    id: "java-graph-1-in-degrees",
    prompt: {
      id: "Edge {u, v} berarah dari u ke v, dengan vertex 0 sampai n - 1 dan n paling banyak 100. Tulis inDegrees(n, edges) yang mengembalikan array sepanjang n, berisi jumlah edge yang masuk ke setiap vertex.",
      en: "An edge {u, v} points from u to v, with vertices 0 to n - 1 and n at most 100. Write inDegrees(n, edges), which returns an array of length n holding the number of edges arriving at each vertex.",
    },
    starter: `int[] inDegrees(int n, int[][] edges) {
    return new int[0];
}`,
    solution: `int[] inDegrees(int n, int[][] edges) {
    int[] degrees = new int[n];
    for (int[] edge : edges) {
        degrees[edge[1]]++;
    }
    return degrees;
}`,
    explanation: {
      id: "Hanya ujung tujuan edge[1] yang bertambah. Kalau edge[0] ikut ditambah, yang dihitung adalah degree graph tidak berarah. new int[n] sudah berisi 0, termasuk untuk vertex yang tidak punya edge.",
      en: "Only the target edge[1] goes up. Adding to edge[0] as well would count the degree of an undirected graph. new int[n] already holds 0, also for vertices without edges.",
    },
    task: {
      type: "code",
      tests: [
        { call: "inDegrees(3, new int[][]{{0, 1}, {2, 1}})", expected: "new int[]{0, 2, 0}" },
        { call: "inDegrees(2, new int[][]{{0, 1}, {1, 0}})", expected: "new int[]{1, 1}" },
        { call: "inDegrees(0, new int[][]{})", expected: "new int[]{}", hidden: true },
        { call: "inDegrees(3, new int[][]{})", expected: "new int[]{0, 0, 0}", hidden: true },
        { call: "inDegrees(4, new int[][]{{3, 0}, {2, 0}, {1, 0}})", expected: "new int[]{3, 0, 0, 0}", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-graph-1-tree",
    prompt: {
      id: "Tiga graph tidak berarah, masing-masing punya vertex 0 sampai 3. Tiap array adalah daftar edge satu graph.",
      en: "Three undirected graphs, each with vertices 0 to 3. Each array is the edge list of one graph.",
    },
    code: `int[][] a = {{3, 1}, {1, 0}, {0, 2}};
int[][] b = {{2, 3}, {0, 1}};
int[][] c = {{3, 0}, {0, 2}, {2, 3}};

void main() {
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
        prompt: { id: "Graph yang vertex 1-nya tidak punya edge", en: "The graph where vertex 1 has no edge" },
        options: [
          { id: "a", en: "a" },
          { id: "c", en: "c" },
          { id: "b", en: "b" },
        ],
      },
    ],
    explanation: {
      id: "Tree harus terhubung semua dan tanpa cycle, dan hanya a yang memenuhi keduanya. c punya cycle 0, 2, 3 dan vertex 1 terpisah. b tidak punya cycle, tetapi terdiri dari dua bagian, jadi bukan tree.",
      en: "A tree must be fully connected and have no cycle, and only a does both. c has the cycle 0, 2, 3 and vertex 1 stands apart. b has no cycle, but it has two parts, so it is not a tree.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "java-graph-1-star-degrees",
    prompt: {
      id: "Graph ini tidak berarah. Tulis semua output program, satu baris per IO.println().",
      en: "This graph is undirected. Write everything the program prints, one line per IO.println().",
    },
    ...varying(
      [5, 3],
      (int) => [int(4, 9), int(0, 3)],
      ([n, hub]) => ({
        explanation: {
          id: `hub terhubung ke semua vertex lain, jadi degree-nya ${n - 1}. Vertex setelahnya hanya punya satu edge, yaitu ke hub. Jumlah ukuran semua list adalah ${2 * n - 2}, dua kali banyaknya edge (${n - 1}), karena tiap edge tercatat di dua list.`,
          en: `hub is linked to every other vertex, so its degree is ${n - 1}. The vertex after it has a single edge, to hub. The sizes of all lists add up to ${2 * n - 2}, twice the number of edges (${n - 1}), because every edge is recorded in two lists.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int n = ${n};
    int hub = ${hub};
    List<List<Integer>> graph = new ArrayList<>();
    for (int v = 0; v < n; v++) {
        graph.add(new ArrayList<>());
    }
    for (int v = 0; v < n; v++) {
        if (v == hub) continue;
        graph.get(hub).add(v);
        graph.get(v).add(hub);
    }
    int total = 0;
    for (List<Integer> neighbors : graph) {
        total += neighbors.size();
    }
    IO.println(graph.get(hub).size());
    IO.println(graph.get((hub + 1) % n).size());
    IO.println(total);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-graph-1-matrix-neighbors",
    prompt: {
      id: "Graph tidak berarah ini disimpan sebagai adjacency matrix. Tulis semua output program, satu baris per IO.println().",
      en: "This undirected graph is stored as an adjacency matrix. Write everything the program prints, one line per IO.println().",
    },
    ...varying(
      [8, 6, 1],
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
          code: `void main() {
    int n = ${n};
    int[][] matrix = new int[n][n];
    int[] targets = {${first}, ${second}};
    for (int v : targets) {
        matrix[0][v] = 1;
        matrix[v][0] = 1;
    }
    int checks = 0;
    for (int v = 0; v < n; v++) {
        checks++;
        if (matrix[0][v] == 1) IO.println(v);
    }
    IO.println("checks " + checks);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-graph-1-names",
    prompt: {
      id: "Vertex graph tidak berarah ini adalah nama orang, disimpan dalam HashMap. Tulis semua output program, satu baris per IO.println().",
      en: "The vertices of this undirected graph are names of people, kept in a HashMap. Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "List dewi berisi gita lalu eko, mengikuti urutan edge. hadi didaftarkan tanpa edge, jadi list-nya ada tetapi ukurannya 0. indra tidak pernah didaftarkan, jadi containsKey bernilai false. Vertex tanpa teman berbeda dengan vertex yang tidak ada.",
      en: "The list of dewi holds gita and then eko, following the order of the edges. hadi was added without an edge, so the list exists but has size 0. indra was never added, so containsKey gives false. A vertex without friends is not the same as a missing vertex.",
    },
    task: {
      type: "output",
      code: `void main() {
    HashMap<String, List<String>> graph = new HashMap<>();
    String[] names = {"dewi", "eko", "gita", "hadi"};
    for (String name : names) {
        graph.put(name, new ArrayList<>());
    }
    String[][] edges = {{"gita", "dewi"}, {"dewi", "eko"}};
    for (String[] edge : edges) {
        graph.get(edge[0]).add(edge[1]);
        graph.get(edge[1]).add(edge[0]);
    }
    IO.println(graph.get("dewi"));
    IO.println(graph.get("hadi").size());
    IO.println(graph.containsKey("hadi") + " " + graph.containsKey("indra"));
}`,
    },
  },
  {
    ...base,
    id: "java-graph-1-weighted",
    prompt: {
      id: "Graph berarah berbobot: tiap edge dari vertex 0 ditulis sebagai {neighbor, bobot}. Program mencari neighbor termurah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "A directed weighted graph: each edge from vertex 0 is written as {neighbor, weight}. The program looks for the cheapest neighbor. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [6, 4, 9],
      (int) => [int(5, 9), int(1, 4), int(5, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Angka pertama di pasangan adalah vertex, angka kedua bobot edge. Neighbor 1 menjadi yang termurah dengan bobot ${a}, lalu neighbor 2 menggantinya dengan ${b}. Bobot ke neighbor 3 (${c}) tidak lebih kecil, jadi tidak ada yang berubah.`,
          en: `The first number of a pair is the vertex, the second the weight of the edge. Neighbor 1 becomes the cheapest with weight ${a}, then neighbor 2 replaces it with ${b}. The weight to neighbor 3 (${c}) is not smaller, so nothing changes.`,
        },
        task: {
          type: "trace",
          code: `void main() {
    int[][] fromZero = {{1, ${a}}, {2, ${b}}, {3, ${c}}};
    int best = -1;
    int lowest = 100;
    int checked = 0;
    for (int[] edge : fromZero) {
        if (edge[1] < lowest) {
            best = edge[0];
            lowest = edge[1];
        }
        checked++;
    }
    IO.println(best + " " + lowest);
}`,
          checkpoints: [
            { line: 11, visit: 1, variables: ["best", "lowest"] },
            { line: 11, visit: 2, variables: ["best", "lowest"] },
            { line: 11, visit: 3, variables: ["best", "lowest"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-graph-1-reverse-trace",
    prompt: {
      id: "Program ini membalik arah semua edge dari sebuah graph berarah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list bersarang seperti [[1], []].",
      en: "This program reverses every edge of a directed graph. Fill in the variables right after the given line has run. Write a nested list like [[1], []].",
    },
    explanation: {
      id: "Edge u -> v menjadi v -> u, jadi yang ditambah adalah list v dengan isi u. List vertex 3 di reversed akhirnya berisi 0, 1, dan 2, yaitu semua vertex yang menunjuk 3. Tidak ada yang menunjuk 2, jadi list-nya tetap kosong.",
      en: "The edge u -> v becomes v -> u, so u is added to the list of v. The list of vertex 3 in reversed ends up with 0, 1 and 2, all the vertices that point at 3. Nothing points at 2, so its list stays empty.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] graph = {{3, 1}, {3}, {3}, {0}};
    List<List<Integer>> reversed = new ArrayList<>();
    for (int i = 0; i < 4; i++) {
        reversed.add(new ArrayList<>());
    }
    for (int u = 0; u < graph.length; u++) {
        for (int v : graph[u]) {
            reversed.get(v).add(u);
        }
    }
    IO.println(reversed);
}`,
      checkpoints: [
        { line: 9, visit: 2, variables: ["reversed"] },
        { line: 9, visit: 3, variables: ["reversed"] },
        { line: 9, visit: 4, variables: ["reversed"] },
      ],
    },
  },
  {
    ...base,
    id: "java-graph-1-memory",
    prompt: {
      id: "Sebuah graph tidak berarah punya 200 vertex dan 300 edge.",
      en: "An undirected graph has 200 vertices and 300 edges.",
    },
    choices: [
      {
        prompt: { id: "Banyak sel pada adjacency matrix", en: "Number of cells in the adjacency matrix" },
        options: [
          { id: "300", en: "300" },
          { id: "600", en: "600" },
          { id: "40000", en: "40000" },
        ],
      },
      {
        prompt: { id: "Total entri neighbor di semua adjacency list", en: "Total neighbor entries in all adjacency lists" },
        options: [
          { id: "40000", en: "40000" },
          { id: "300", en: "300" },
          { id: "600", en: "600" },
        ],
      },
    ],
    explanation: {
      id: "Matrix selalu berukuran V kali V, yaitu 200 kali 200, berapa pun edge-nya. Adjacency list mencatat setiap edge tidak berarah dua kali, jadi ada 600 entri. Untuk graph yang jarang edge-nya, list jauh lebih hemat.",
      en: "A matrix is always V by V, 200 times 200, however many edges there are. Adjacency lists record every undirected edge twice, so there are 600 entries. For a graph with few edges, lists are far smaller.",
    },
    task: { type: "choice", answers: [2, 2] },
  },
  {
    ...base,
    id: "java-graph-1-fix-max-degree",
    prompt: {
      id: "maxDegreeVertex(graph) harus mengembalikan vertex dengan neighbor terbanyak pada graph tidak berarah. Jika seri, ambil nomor terkecil. Jika graph tidak punya vertex, kembalikan -1. Kode ini salah, perbaiki.",
      en: "maxDegreeVertex(graph) should return the vertex with the most neighbors in an undirected graph. On a tie, take the smallest number. If the graph has no vertex, return -1. This code is wrong, fix it.",
    },
    starter: `int maxDegreeVertex(int[][] graph) {
    int best = -1;
    int most = -1;
    for (int u = 0; u < graph.length; u++) {
        for (int v : graph[u]) {
            if (v > most) {
                most = v;
                best = u;
            }
        }
    }
    return best;
}`,
    solution: `int maxDegreeVertex(int[][] graph) {
    int best = -1;
    int most = -1;
    for (int u = 0; u < graph.length; u++) {
        if (graph[u].length > most) {
            most = graph[u].length;
            best = u;
        }
    }
    return best;
}`,
    explanation: {
      id: "Degree adalah panjang daftar neighbor, bukan nomor neighbor yang terbesar. Kode lama membandingkan nomor vertex. Pakai > agar saat seri vertex yang lebih awal tetap dipilih, dan mulai dari -1 agar vertex tanpa edge pun bisa terpilih.",
      en: "The degree is the length of the neighbor list, not the largest neighbor number. The old code compared vertex numbers. Use > so the earlier vertex stays on a tie, and start from -1 so that even a vertex without edges can be chosen.",
    },
    task: {
      type: "code",
      tests: [
        { call: "maxDegreeVertex(new int[][]{{1}, {0, 2}, {1}})", expected: "1" },
        { call: "maxDegreeVertex(new int[][]{{2, 1}, {0, 3}, {0}, {1}})", expected: "0" },
        { call: "maxDegreeVertex(new int[][]{})", expected: "-1", hidden: true },
        { call: "maxDegreeVertex(new int[][]{{}, {}})", expected: "0", hidden: true },
        { call: "maxDegreeVertex(new int[][]{{3}, {3}, {3}, {0, 1, 2}})", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-graph-1-matrix-to-list",
    prompt: {
      id: "matrix adalah adjacency matrix berarah berukuran n kali n, dengan n paling banyak 50. Tulis matrixToList(matrix) yang mengembalikan adjacency list-nya (List berisi List), dengan neighbor urut dari nomor terkecil. Nilai 1 di matrix[u][u] berarti u ada di list-nya sendiri.",
      en: "matrix is a directed adjacency matrix of size n by n, with n at most 50. Write matrixToList(matrix), which returns its adjacency list (a List of Lists), with neighbors ordered from the smallest number. A 1 at matrix[u][u] means u is in its own list.",
    },
    starter: `List<List<Integer>> matrixToList(int[][] matrix) {
    return new ArrayList<>();
}`,
    solution: `List<List<Integer>> matrixToList(int[][] matrix) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int u = 0; u < matrix.length; u++) {
        graph.add(new ArrayList<>());
        for (int v = 0; v < matrix.length; v++) {
            if (matrix[u][v] == 1) graph.get(u).add(v);
        }
    }
    return graph;
}`,
    explanation: {
      id: "Baris u berisi edge yang keluar dari u, dan yang disimpan adalah nomor kolom v, bukan isi selnya. Seluruh baris harus dibaca, karena graph berarah: hanya memeriksa setengah matrix akan kehilangan edge.",
      en: "Row u holds the edges leaving u, and what you store is the column number v, not the value of the cell. The whole row must be read, because the graph is directed: checking only half the matrix loses edges.",
    },
    task: {
      type: "code",
      tests: [
        { call: "matrixToList(new int[][]{{0, 1, 1}, {0, 0, 0}, {0, 1, 0}})", expected: "List.of(List.of(1, 2), List.of(), List.of(1))" },
        { call: "matrixToList(new int[][]{{0, 0}, {1, 0}})", expected: "List.of(List.of(), List.of(0))" },
        { call: "matrixToList(new int[][]{})", expected: "List.of()", hidden: true },
        { call: "matrixToList(new int[][]{{1}})", expected: "List.of(List.of(0))", hidden: true },
        { call: "matrixToList(new int[][]{{0, 0, 0}, {0, 0, 0}, {0, 0, 0}})", expected: "List.of(List.of(), List.of(), List.of())", hidden: true },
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
          id: "Cara paling umum menyimpan graph adalah adjacency list: untuk setiap vertex, simpan list neighbornya. Di program ini `graph.get(u)` adalah list neighbor vertex `u`. Kalau nama vertex bukan angka, pakai `HashMap` dengan nama sebagai key.\n\nLoop pertama membuat empat list kosong yang terpisah, supaya vertex tanpa edge tetap ada. Di loop kedua, satu edge dicatat dua kali karena edge tidak berarah. Untuk edge berarah, cukup `graph.get(u).add(v)`. Kalau graph-nya tidak berubah, kamu juga bisa menulisnya langsung sebagai `int[][]`.\n\nHasilnya, list vertex 0 berisi 1 dan 2, sedangkan list vertex 3 kosong.",
          en: "The most common way to store a graph is an adjacency list: for every vertex, keep the list of its neighbors. In this program `graph.get(u)` is the neighbor list of vertex `u`. When vertex names are not numbers, use a `HashMap` with the names as keys.\n\nThe first loop creates four separate empty lists, so a vertex without edges still exists. In the second loop, one edge is recorded twice because it is undirected. For a directed edge, `graph.get(u).add(v)` is enough. When the graph does not change, you can also write it directly as an `int[][]`.\n\nAs a result, the list of vertex 0 holds 1 and 2, while the list of vertex 3 is empty.",
        },
        code: `void main() {
    int[][] edges = {{0, 1}, {0, 2}};
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < 4; i++) {
        graph.add(new ArrayList<>());
    }
    for (int[] edge : edges) {
        graph.get(edge[0]).add(edge[1]);
        graph.get(edge[1]).add(edge[0]);
    }
    IO.println(graph);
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

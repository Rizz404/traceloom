import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "bfs-1" };
const rules = {
  id: "graph[u] adalah daftar neighbor u. Neighbor diperiksa sesuai urutan di daftar.",
  en: "graph[u] is the neighbor list of u. Neighbors are checked in the order of the list.",
};

const questions: Question[] = [
  {
    ...base,
    id: "java-bfs-1-queue-trace",
    prompt: {
      id: `${rules.id} Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].`,
      en: `${rules.en} Fill in the variables right after the given line has run. Write a list like [1, 2].`,
    },
    explanation: {
      id: "poll() mengambil dari depan queue. Vertex 3 dan 1 masuk saat 0 diproses, dengan urutan itu, lalu 2 masuk saat 3 diproses. Saat 1 diproses, seen[2] sudah true sehingga 2 tidak masuk dua kali.",
      en: "poll() takes from the front of the queue. Vertices 3 and 1 enter while 0 is processed, in that order, then 2 enters while 3 is processed. When 1 is processed, seen[2] is already true, so 2 does not enter twice.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] graph = {{3, 1}, {2}, {}, {2}};
    boolean[] seen = new boolean[4];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    seen[0] = true;
    queue.add(0);
    List<Integer> order = new ArrayList<>();
    while (!queue.isEmpty()) {
        int u = queue.poll();
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
        order.add(u);
    }
    IO.println(order);
}`,
      checkpoints: [
        { line: 16, visit: 1, variables: ["u", "order"] },
        { line: 16, visit: 2, variables: ["u", "order"] },
        { line: 16, visit: 3, variables: ["u", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "java-bfs-1-order",
    prompt: {
      id: "BFS mulai dari vertex 0 pada graph ini. Neighbor diperiksa sesuai urutan di daftar.",
      en: "BFS starts at vertex 0 on this graph. Neighbors are checked in the order of the list.",
    },
    code: `int[][] graph = {
    {4, 2},  // 0
    {2},     // 1
    {0, 1},  // 2
    {4},     // 3
    {0, 3},  // 4
};

void main() {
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
    id: "java-bfs-1-bfs-order",
    prompt: {
      id: `${rules.id} Tulis bfsOrder(graph, start) yang mengembalikan list vertex yang bisa dicapai dari start, dalam urutan BFS. Setiap vertex muncul sekali. Graph punya paling banyak 100 vertex, boleh punya cycle, dan start selalu ada.`,
      en: `${rules.en} Write bfsOrder(graph, start), which returns a list of the vertices reachable from start in BFS order. Every vertex appears once. The graph has at most 100 vertices, may have cycles, and start always exists.`,
    },
    starter: `List<Integer> bfsOrder(int[][] graph, int start) {
    return new ArrayList<>();
}`,
    solution: `List<Integer> bfsOrder(int[][] graph, int start) {
    boolean[] seen = new boolean[graph.length];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    List<Integer> order = new ArrayList<>();
    seen[start] = true;
    queue.add(start);
    while (!queue.isEmpty()) {
        int u = queue.poll();
        order.add(u);
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
    }
    return order;
}`,
    explanation: {
      id: "Tandai vertex saat ia masuk queue, bukan saat diproses. Kalau tidak, vertex dengan dua pendahulu bisa masuk dua kali. Urutan hasil adalah urutan vertex keluar dari queue.",
      en: "Mark a vertex when it enters the queue, not when it is processed. Otherwise a vertex with two predecessors can enter twice. The result is the order in which vertices leave the queue.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bfsOrder(new int[][]{{1, 2}, {0, 3}, {0, 3}, {1, 2}}, 0)", expected: "List.of(0, 1, 2, 3)" },
        { call: "bfsOrder(new int[][]{{1}, {2}, {0}}, 1)", expected: "List.of(1, 2, 0)" },
        { call: "bfsOrder(new int[][]{{}}, 0)", expected: "List.of(0)", hidden: true },
        { call: "bfsOrder(new int[][]{{1}, {0}, {3}, {2}}, 2)", expected: "List.of(2, 3)", hidden: true },
        { call: "bfsOrder(new int[][]{{3, 1}, {2}, {}, {2}}, 0)", expected: "List.of(0, 3, 1, 2)", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-bfs-1-levels-output",
    prompt: {
      id: "Program ini memproses graph level demi level. Tulis semua output program, satu baris per IO.println().",
      en: "This program processes a graph level by level. Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Setiap putaran while mengolah tepat satu level. Level 0 berisi 4, level 1 berisi 2 dan 5, level 2 berisi 0 dan 3, lalu level 3 berisi 1. Vertex 3 hanya dicatat sekali walaupun dicapai dari 2 dan 5.",
      en: "Each turn of the while loop handles exactly one level. Level 0 holds 4, level 1 holds 2 and 5, level 2 holds 0 and 3, and level 3 holds 1. Vertex 3 is recorded once even though both 2 and 5 reach it.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[][] graph = {{1}, {}, {0, 3}, {1}, {2, 5}, {3}};
    boolean[] seen = new boolean[6];
    seen[4] = true;
    List<Integer> level = List.of(4);
    while (!level.isEmpty()) {
        IO.println(level);
        List<Integer> following = new ArrayList<>();
        for (int u : level) {
            for (int v : graph[u]) {
                if (!seen[v]) {
                    seen[v] = true;
                    following.add(v);
                }
            }
        }
        level = following;
    }
}`,
    },
  },
  {
    ...base,
    id: "java-bfs-1-path-cost",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once, for n ≥ 1. How many are there for n = 9, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Graph ini berupa satu rantai dengan n - 1 edge tidak berarah. Setiap list neighbor dibaca sekali, sehingga setiap edge diperiksa dari kedua ujungnya: 2n - 2, atau 16 untuk n = 9. BFS membaca tiap list sekali saja.",
      en: "The graph is one chain with n - 1 undirected edges. Every neighbor list is read once, so each edge is checked from both ends: 2n - 2, or 16 for n = 9. BFS reads each list only once.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        graph.add(new ArrayList<>());
    }
    for (int i = 1; i < n; i++) {
        graph.get(i - 1).add(i);
        graph.get(i).add(i - 1);
    }
    boolean[] seen = new boolean[n];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    seen[0] = true;
    queue.add(0);
    while (!queue.isEmpty()) {
        for (int v : graph.get(queue.poll())) {
            IO.println(v);
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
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
    id: "java-bfs-1-level-groups",
    prompt: {
      id: `${rules.id} Tulis levelGroups(graph, start) yang mengembalikan list level: elemen pertama berisi start saja, berikutnya vertex berjarak satu edge, lalu dua edge, dan seterusnya. Di dalam satu level, vertex diurutkan sesuai saat ditemukan BFS. Vertex yang tidak bisa dicapai tidak ikut. Graph punya paling banyak 100 vertex dan start selalu ada.`,
      en: `${rules.en} Write levelGroups(graph, start), which returns a list of levels: first a level holding only start, then the vertices one edge away, then two edges away, and so on. Inside a level, vertices are in the order BFS finds them. Unreachable vertices are left out. The graph has at most 100 vertices and start always exists.`,
    },
    starter: `List<List<Integer>> levelGroups(int[][] graph, int start) {
    return new ArrayList<>();
}`,
    solution: `List<List<Integer>> levelGroups(int[][] graph, int start) {
    boolean[] seen = new boolean[graph.length];
    List<List<Integer>> levels = new ArrayList<>();
    List<Integer> level = List.of(start);
    seen[start] = true;
    while (!level.isEmpty()) {
        levels.add(level);
        List<Integer> following = new ArrayList<>();
        for (int u : level) {
            for (int v : graph[u]) {
                if (!seen[v]) {
                    seen[v] = true;
                    following.add(v);
                }
            }
        }
        level = following;
    }
    return levels;
}`,
    explanation: {
      id: "Kumpulkan neighbor baru ke list following, lalu jadikan following sebagai level berikutnya. Cara lain adalah mencatat ukuran queue di awal setiap level. Tanpa batas seperti itu, level akan tercampur.",
      en: "Collect new neighbors into a list following, then make it the next level. Another way is to note the queue size at the start of each level. Without such a border the levels get mixed.",
    },
    task: {
      type: "code",
      tests: [
        { call: "levelGroups(new int[][]{{1, 2}, {3}, {3}, {}}, 0)", expected: "List.of(List.of(0), List.of(1, 2), List.of(3))" },
        { call: "levelGroups(new int[][]{{1}, {0}}, 1)", expected: "List.of(List.of(1), List.of(0))" },
        { call: "levelGroups(new int[][]{{}}, 0)", expected: "List.of(List.of(0))", hidden: true },
        { call: "levelGroups(new int[][]{{2, 1}, {}, {3}, {}, {}}, 0)", expected: "List.of(List.of(0), List.of(2, 1), List.of(3))", hidden: true },
        { call: "levelGroups(new int[][]{{1}, {2}, {0}}, 2)", expected: "List.of(List.of(2), List.of(0), List.of(1))", hidden: true },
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
          id: "BFS memakai queue, sehingga yang ditemukan lebih dulu juga diproses lebih dulu. Di Java pakai `ArrayDeque`: `add` menambah di belakang dan `poll` mengambil dari depan. `remove(0)` pada `ArrayList` lambat karena semua elemen harus digeser.\n\nGraph boleh punya cycle, jadi kita butuh array `boolean[] seen`, yang awalnya berisi `false` semua. Tandai vertex saat ia masuk queue. Kalau ditandai saat keluar, vertex yang sama bisa mengantre dua kali.",
          en: "BFS uses a queue, so what is found first is also processed first. In Java use `ArrayDeque`: `add` adds at the back and `poll` takes from the front. `remove(0)` on an `ArrayList` is slow because every element has to shift.\n\nA graph may have cycles, so we need a `boolean[] seen` array, which starts out all `false`. Mark a vertex when it enters the queue. If it is marked when it leaves, the same vertex can queue up twice.",
        },
      },
      {
        title: { id: "Trace satu graph", en: "Tracing one graph" },
        body: {
          id: "Mulai dari 0, queue berisi 0. Memproses 0 menambahkan 1 dan 2. Memproses 1 menambahkan 3.\n\nLalu giliran 2. Neighbornya 3 sudah ditandai, jadi dilewati. Memproses 3 tidak menambah apa pun. Saat queue kosong, loop selesai dan program mencetak urutannya: 0, 1, 2, 3.",
          en: "Starting at 0, the queue holds 0. Processing 0 adds 1 and 2. Processing 1 adds 3.\n\nThen it is the turn of 2. Its neighbor 3 is already marked, so it is skipped. Processing 3 adds nothing. When the queue is empty, the loop ends and the program prints the order: 0, 1, 2, 3.",
        },
        code: `void main() {
    int[][] graph = {{1, 2}, {3}, {3}, {}};
    boolean[] seen = new boolean[4];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    List<Integer> order = new ArrayList<>();
    seen[0] = true;
    queue.add(0);
    while (!queue.isEmpty()) {
        int u = queue.poll();
        order.add(u);
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
    }
    IO.println(order);
}`,
      },
      {
        title: { id: "Biaya", en: "Cost" },
        body: {
          id: "Setiap vertex yang tercapai masuk queue paling banyak sekali, dan daftar neighbornya dibaca sekali. Waktunya O(V + E), dengan V jumlah vertex dan E jumlah edge. Memori tambahan untuk queue dan `seen` adalah O(V). Membaca `seen[v]` butuh O(1), sedangkan `contains` pada list harus memeriksa satu per satu.",
          en: "Every reached vertex enters the queue at most once, and its neighbor list is read once. The time is O(V + E), with V vertices and E edges. The extra memory for the queue and `seen` is O(V). Reading `seen[v]` takes O(1), while `contains` on a list checks one item at a time.",
        },
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Lupa menandai vertex awal. Menandai terlalu lambat. Memakai `pollLast()` sebagai ganti `poll()`, yang mengubah queue menjadi stack, sehingga urutannya tidak lagi level demi level. Mengira BFS mencapai semua vertex, padahal hanya yang terhubung dari titik awal. Ingat juga bahwa urutan neighbor menentukan urutan di dalam satu level.\n\nCara berlatih yang baik adalah menulis dua hal di setiap langkah: isi `queue` dan isi `seen`. Dengan begitu terlihat mana yang sudah diproses dan mana yang masih menunggu.\n\nUji kodemu dengan graph berisi satu vertex, graph dengan cycle, dan graph yang punya bagian terpisah. Ketiganya cepat menunjukkan kesalahan pada catatan visited. Kalau sebuah vertex muncul dua kali di hasil, periksa kapan kamu menandainya.",
          en: "Forgetting to mark the start vertex. Marking too late. Using `pollLast()` instead of `poll()`, which turns the queue into a stack, so the order is no longer level by level. Assuming BFS reaches every vertex, while it reaches only those connected from the start. Remember too that neighbor order decides the order inside a level.\n\nA good way to practice is to write two things at every step: the contents of `queue` and of `seen`. That shows what has been processed and what is still waiting.\n\nTest your code with a graph of one vertex, a graph with a cycle and a graph with a separate part. These three quickly expose mistakes in the visited record. If a vertex shows up twice in the result, check when you mark it.",
        },
      },
    ],
  },
  questions,
};

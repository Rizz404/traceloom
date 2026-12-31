import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "bfs-1" };
const rules = {
  id: "graph[u] adalah list neighbor u. Neighbor diperiksa sesuai urutan di list.",
  en: "graph[u] is the neighbor list of u. Neighbors are checked in the order of the list.",
};

const questions: Question[] = [
  {
    ...base,
    id: "python-bfs-1-queue-trace",
    prompt: {
      id: `${rules.id} Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].`,
      en: `${rules.en} Fill in the variables right after the given line has run. Write a list like [1, 2].`,
    },
    explanation: {
      id: "popleft() mengambil dari depan queue. Vertex 2 dan 1 masuk saat 0 diproses, dengan urutan itu, lalu 3 masuk saat 2 diproses. Saat 1 diproses, 3 sudah ada di seen sehingga tidak masuk dua kali.",
      en: "popleft() takes from the front of the queue. Vertices 2 and 1 enter while 0 is processed, in that order, then 3 enters while 2 is processed. When 1 is processed, 3 is already in seen, so it does not enter twice.",
    },
    task: {
      type: "trace",
      code: `from collections import deque

graph = [[2, 1], [3], [3], []]
seen = {0}
queue = deque([0])
order = []
while queue:
    u = queue.popleft()
    for v in graph[u]:
        if v not in seen:
            seen.add(v)
            queue.append(v)
    order.append(u)
print(order)`,
      checkpoints: [
        { line: 13, visit: 1, variables: ["u", "order"] },
        { line: 13, visit: 2, variables: ["u", "order"] },
        { line: 13, visit: 3, variables: ["u", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-1-order",
    prompt: {
      id: "BFS mulai dari vertex 0 pada graph ini. Neighbor diperiksa sesuai urutan di list.",
      en: "BFS starts at vertex 0 on this graph. Neighbors are checked in the order of the list.",
    },
    code: `graph = [
    [3, 1],  # 0
    [0, 2],  # 1
    [1],     # 2
    [0, 4],  # 3
    [3],     # 4
]`,
    choices: [
      {
        prompt: { id: "Urutan vertex diproses", en: "Order in which vertices are processed" },
        options: [
          { id: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" },
          { id: "0, 3, 4, 1, 2", en: "0, 3, 4, 1, 2" },
          { id: "0, 3, 1, 4, 2", en: "0, 3, 1, 4, 2" },
        ],
      },
    ],
    explanation: {
      id: "List 0 adalah [3, 1], jadi 3 masuk queue sebelum 1. Karena 3 diproses lebih dulu, neighbornya 4 masuk sebelum 2. Urutan 0, 3, 4, 1, 2 adalah urutan DFS, yang masuk terus ke dalam.",
      en: "The list of 0 is [3, 1], so 3 enters the queue before 1. Because 3 is processed first, its neighbor 4 enters before 2. The order 0, 3, 4, 1, 2 is a depth first order, which keeps going deeper.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-bfs-1-bfs-order",
    prompt: {
      id: `${rules.id} Tulis bfs_order(graph, start) yang mengembalikan list vertex yang bisa dicapai dari start, dalam urutan BFS. Setiap vertex muncul sekali. Graph boleh punya cycle, dan start selalu ada.`,
      en: `${rules.en} Write bfs_order(graph, start), which returns a list of the vertices reachable from start in BFS order. Every vertex appears once. The graph may have cycles, and start always exists.`,
    },
    starter: `from collections import deque

def bfs_order(graph, start):
    pass`,
    solution: `from collections import deque

def bfs_order(graph, start):
    seen = {start}
    queue = deque([start])
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                seen.add(v)
                queue.append(v)
    return order`,
    explanation: {
      id: "Tandai vertex saat ia masuk queue, bukan saat diproses. Kalau tidak, vertex dengan dua pendahulu bisa masuk dua kali. Urutan hasil adalah urutan vertex keluar dari queue.",
      en: "Mark a vertex when it enters the queue, not when it is processed. Otherwise a vertex with two predecessors can enter twice. The result is the order in which vertices leave the queue.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bfs_order([[1, 2], [0, 3], [0, 3], [1, 2]], 0)", expected: "[0, 1, 2, 3]" },
        { call: "bfs_order([[1], [2], [0]], 1)", expected: "[1, 2, 0]" },
        { call: "bfs_order([[]], 0)", expected: "[0]", hidden: true },
        { call: "bfs_order([[1], [0], [3], [2]], 2)", expected: "[2, 3]", hidden: true },
        { call: "bfs_order([[3, 1], [2], [], [2]], 0)", expected: "[0, 3, 1, 2]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-1-levels-output",
    prompt: {
      id: "Program ini memproses graph level demi level. Tulis semua output program, satu baris per print().",
      en: "This program processes a graph level by level. Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Setiap putaran while mengolah tepat satu level. Level 0 berisi 5, level 1 berisi 4 dan 3, level 2 berisi 1 dan 2, lalu level 3 berisi 0. Vertex 1 hanya dicatat sekali walaupun dicapai dari 4 dan 3.",
      en: "Each turn of the while loop handles exactly one level. Level 0 holds 5, level 1 holds 4 and 3, level 2 holds 1 and 2, and level 3 holds 0. Vertex 1 is recorded once even though both 4 and 3 reach it.",
    },
    task: {
      type: "output",
      code: `graph = [[], [0], [0], [1, 2], [1], [4, 3]]
seen = {5}
level = [5]
while level:
    print(level)
    following = []
    for u in level:
        for v in graph[u]:
            if v not in seen:
                seen.add(v)
                following.append(v)
    level = following`,
    },
  },
  {
    ...base,
    id: "python-bfs-1-path-cost",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once, for n ≥ 1. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Graph ini berupa satu rantai dengan n - 1 edge tidak berarah. Setiap list neighbor dibaca sekali, sehingga setiap edge diperiksa dari kedua ujungnya: 2n - 2, atau 14 untuk n = 8. BFS membaca tiap list sekali saja.",
      en: "The graph is one chain with n - 1 undirected edges. Every neighbor list is read once, so each edge is checked from both ends: 2n - 2, or 14 for n = 8. BFS reads each list only once.",
    },
    task: {
      type: "complexity",
      code: `from collections import deque

def work(n):
    graph = [[] for _ in range(n)]
    for i in range(1, n):
        graph[i - 1].append(i)
        graph[i].append(i - 1)
    seen = {0}
    queue = deque([0])
    while queue:
        for v in graph[queue.popleft()]:
            print(v)
            if v not in seen:
                seen.add(v)
                queue.append(v)`,
      call: "work(n)",
      n: 8,
      formula: "2n-2",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "python-bfs-1-level-groups",
    prompt: {
      id: `${rules.id} Tulis level_groups(graph, start) yang mengembalikan list level: elemen pertama [start], berikutnya vertex berjarak satu edge, lalu dua edge, dan seterusnya. Di dalam satu level, vertex diurutkan sesuai saat ditemukan BFS. Vertex yang tidak bisa dicapai tidak ikut. start selalu ada.`,
      en: `${rules.en} Write level_groups(graph, start), which returns a list of levels: first [start], then the vertices one edge away, then two edges away, and so on. Inside a level, vertices are in the order BFS finds them. Unreachable vertices are left out. start always exists.`,
    },
    starter: `def level_groups(graph, start):
    pass`,
    solution: `def level_groups(graph, start):
    seen = {start}
    levels = []
    level = [start]
    while level:
        levels.append(level)
        following = []
        for u in level:
            for v in graph[u]:
                if v not in seen:
                    seen.add(v)
                    following.append(v)
        level = following
    return levels`,
    explanation: {
      id: "Kumpulkan neighbor baru ke list following, lalu jadikan following sebagai level berikutnya. Cara lain adalah mencatat panjang queue di awal setiap level. Tanpa batas seperti itu, level akan tercampur.",
      en: "Collect new neighbors into a list following, then make it the next level. Another way is to note the queue length at the start of each level. Without such a border the levels get mixed.",
    },
    task: {
      type: "code",
      tests: [
        { call: "level_groups([[1, 2], [3], [3], []], 0)", expected: "[[0], [1, 2], [3]]" },
        { call: "level_groups([[1], [0]], 1)", expected: "[[1], [0]]" },
        { call: "level_groups([[]], 0)", expected: "[[0]]", hidden: true },
        { call: "level_groups([[2, 1], [], [3], [], []], 0)", expected: "[[0], [2, 1], [3]]", hidden: true },
        { call: "level_groups([[1], [2], [0]], 2)", expected: "[[2], [0], [1]]", hidden: true },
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
          id: "BFS memakai queue, sehingga yang ditemukan lebih dulu juga diproses lebih dulu. Di Python pakai `deque`: `append` menambah di belakang dan `popleft` mengambil dari depan. `pop(0)` pada list lambat karena semua elemen harus digeser.\n\nGraph boleh punya cycle, jadi kita butuh set `seen`. Tandai vertex saat ia masuk queue. Kalau ditandai saat keluar, vertex yang sama bisa mengantre dua kali.",
          en: "BFS uses a queue, so what is found first is also processed first. In Python use `deque`: `append` adds at the back and `popleft` takes from the front. `pop(0)` on a list is slow because every element has to shift.\n\nA graph may have cycles, so we need a set called `seen`. Mark a vertex when it enters the queue. If it is marked when it leaves, the same vertex can queue up twice.",
        },
      },
      {
        title: { id: "Trace satu graph", en: "Tracing one graph" },
        body: {
          id: "Mulai dari 0, queue berisi 0. Memproses 0 menambahkan 1 dan 2. Memproses 1 menambahkan 3.\n\nLalu giliran 2. Neighbornya 3 sudah ditandai, jadi dilewati. Memproses 3 tidak menambah apa pun. Saat queue kosong, loop selesai dan program mencetak urutannya: 0, 1, 2, 3.",
          en: "Starting at 0, the queue holds 0. Processing 0 adds 1 and 2. Processing 1 adds 3.\n\nThen it is the turn of 2. Its neighbor 3 is already marked, so it is skipped. Processing 3 adds nothing. When the queue is empty, the loop ends and the program prints the order: 0, 1, 2, 3.",
        },
        code: `from collections import deque

graph = [[1, 2], [3], [3], []]
seen = {0}
queue = deque([0])
order = []
while queue:
    u = queue.popleft()
    order.append(u)
    for v in graph[u]:
        if v not in seen:
            seen.add(v)
            queue.append(v)
print(order)`,
      },
      {
        title: { id: "Biaya", en: "Cost" },
        body: {
          id: "Setiap vertex yang tercapai masuk queue paling banyak sekali, dan list neighbornya dibaca sekali. Waktunya O(V + E), dengan V jumlah vertex dan E jumlah edge. Memori tambahan untuk queue dan `seen` adalah O(V). `v not in seen` pada set rata-rata O(1), sedangkan pada list harus memeriksa satu per satu.",
          en: "Every reached vertex enters the queue at most once, and its neighbor list is read once. The time is O(V + E), with V vertices and E edges. The extra memory for the queue and `seen` is O(V). `v not in seen` on a set takes O(1) on average, while on a list it checks one item at a time.",
        },
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Lupa menandai vertex awal. Menandai terlalu lambat. Memakai `pop()` sebagai ganti `popleft()`, yang mengubah queue menjadi stack, sehingga urutannya tidak lagi level demi level. Mengira BFS mencapai semua vertex, padahal hanya yang terhubung dari titik awal. Ingat juga bahwa urutan neighbor menentukan urutan di dalam satu level.\n\nCara berlatih yang baik adalah menulis dua hal di setiap langkah: isi `queue` dan isi `seen`. Dengan begitu terlihat mana yang sudah diproses dan mana yang masih menunggu.\n\nUji kodemu dengan graph berisi satu vertex, graph dengan cycle, dan graph yang punya bagian terpisah. Ketiganya cepat menunjukkan kesalahan pada catatan visited. Kalau sebuah vertex muncul dua kali di hasil, periksa kapan kamu menandainya.",
          en: "Forgetting to mark the start vertex. Marking too late. Using `pop()` instead of `popleft()`, which turns the queue into a stack, so the order is no longer level by level. Assuming BFS reaches every vertex, while it reaches only those connected from the start. Remember too that neighbor order decides the order inside a level.\n\nA good way to practice is to write two things at every step: the contents of `queue` and of `seen`. That shows what has been processed and what is still waiting.\n\nTest your code with a graph of one vertex, a graph with a cycle and a graph with a separate part. These three quickly expose mistakes in the visited record. If a vertex shows up twice in the result, check when you mark it.",
        },
      },
    ],
  },
  questions,
};

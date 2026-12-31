import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "python-bfs-1-late-mark",
    prompt: {
      id: "BFS ini baru menandai vertex saat ia keluar dari queue. Tulis semua output program, satu baris per print().",
      en: "This BFS marks a vertex only when it leaves the queue. Write everything the program prints, one line per print().",
    },
    ...varying(
      [4, 2],
      (int) => [int(3, 8), int(2, 5)],
      ([k, s]) => ({
        explanation: {
          id: `Vertex 0 punya ${k} neighbor, dan masing-masing menunjuk ke ${s} vertex yang sama di level 2. Vertex level 2 belum ditandai selama level 1 diproses, jadi tiap vertex itu masuk ${k} kali. Total yang masuk queue 1 + ${k} + ${k * s} = ${1 + k + k * s}, padahal vertex berbeda hanya ${1 + k + s}. Tandai saat masuk queue agar tidak terjadi.`,
          en: `Vertex 0 has ${k} neighbors, and each of them points at the same vertices on level 2 (${s} of them). A level 2 vertex is still unmarked while level 1 is processed, so each one enters ${k} times. In total 1 + ${k} + ${k * s} = ${1 + k + k * s} entries go into the queue, while there are only ${1 + k + s} different vertices. Mark on entry to avoid this.`,
        },
        task: {
          type: "output",
          code: `k = ${k}
s = ${s}
graph = [[]]
for i in range(1, k + 1):
    graph[0].append(i)
    graph.append([])
    for j in range(1, s + 1):
        graph[i].append(k + j)
for j in range(s):
    graph.append([])
seen = set()
queue = [0]
head = 0
while head < len(queue):
    seen.add(queue[head])
    for v in graph[queue[head]]:
        if v not in seen:
            queue.append(v)
    head += 1
print(len(queue))
print(len(seen))`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bfs-1-chain-middle",
    prompt: {
      id: "Graph ini berupa rantai tidak berarah 0, 1, 2, dan seterusnya, dan BFS mulai dari tengahnya. Tulis output program.",
      en: "This graph is an undirected chain 0, 1, 2 and so on, and BFS starts in its middle. Write the output of the program.",
    },
    ...varying(
      [8, 4],
      (int) => {
        const n = int(5, 10);
        return [n, int(2, n - 2)];
      },
      ([n, s]) => ({
        explanation: {
          id: `List neighbor vertex di tengah rantai berisi vertex kiri lalu vertex kanan, jadi level 1 berisi ${s - 1} lalu ${s + 1}. BFS terus bergantian ke dua sisi selama keduanya masih punya vertex. Ia tidak menghabiskan satu sisi dulu.`,
          en: `The neighbor list of a vertex inside the chain holds the left vertex and then the right one, so level 1 is ${s - 1} then ${s + 1}. BFS keeps taking turns between the two sides while both still have vertices. It does not finish one side first.`,
        },
        task: {
          type: "output",
          code: `from collections import deque

n = ${n}
graph = [[] for _ in range(n)]
for i in range(1, n):
    graph[i - 1].append(i)
    graph[i].append(i - 1)
seen = {${s}}
queue = deque([${s}])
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
      }),
    ),
  },
  {
    ...base,
    id: "python-bfs-1-waiting",
    prompt: {
      id: "Setelah memproses sebuah vertex, program mencetak vertex itu dan banyaknya vertex yang masih menunggu di queue. Tulis semua output program, satu baris per print().",
      en: "After processing a vertex, the program prints it and the number of vertices still waiting in the queue. Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "len(queue) setelah popleft() dan penambahan neighbor adalah banyaknya yang masih antre. Saat 2 diproses, 1 masih menunggu, lalu 3 dan 5 bergabung di belakangnya. Karena itu angkanya naik menjadi 3.",
      en: "len(queue) after popleft() and after adding the neighbors is the number still in line. When 2 is processed, 1 is still waiting, and 3 and 5 join behind it. That is why the number rises to 3.",
    },
    task: {
      type: "output",
      code: `from collections import deque

graph = [[2, 1], [4], [3, 5], [], [6], [], []]
seen = {0}
queue = deque([0])
while queue:
    u = queue.popleft()
    for v in graph[u]:
        if v not in seen:
            seen.add(v)
            queue.append(v)
    print(u, len(queue))`,
    },
  },
  {
    ...base,
    id: "python-bfs-1-number-graph",
    prompt: {
      id: "Graph ini tidak disimpan: neighbor dari angka u adalah u + s lalu u * 2. Loop hanya memproses 4 vertex pertama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "This graph is not stored: the neighbors of a number u are u + s and then u * 2. The loop processes only the first 4 vertices. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    ...varying(
      [6],
      (int) => [int(2, 30)],
      ([s]) => ({
        explanation: {
          id: `Vertex bisa berupa angka apa saja, dan neighbornya dihitung saat diperlukan. Dari ${s}, kedua langkah sama-sama menghasilkan ${2 * s}, jadi ia masuk sekali. Dari ${3 * s}, angka ${4 * s} sudah ada di seen dan hanya ${6 * s} yang masuk.`,
          en: `A vertex can be any number, and its neighbors are worked out when needed. From ${s}, both moves give ${2 * s}, so it enters once. From ${3 * s}, the number ${4 * s} is already in seen and only ${6 * s} enters.`,
        },
        task: {
          type: "trace",
          code: `s = ${s}
seen = {s}
queue = [s]
for head in range(4):
    u = queue[head]
    for v in [u + s, u * 2]:
        if v not in seen:
            seen.add(v)
            queue.append(v)
    print(u)`,
          checkpoints: [
            { line: 10, visit: 2, variables: ["u", "queue"] },
            { line: 10, visit: 3, variables: ["u", "queue"] },
            { line: 10, visit: 4, variables: ["u", "queue"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bfs-1-level-size",
    prompt: {
      id: "Program ini mencatat ukuran level sebelum memprosesnya. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "This program notes the size of a level before processing it. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    explanation: {
      id: "size dihitung sekali di awal level, sehingga vertex yang ditambahkan selama level itu tidak ikut diproses sekarang. Setiap putaran while menghabiskan tepat satu level, dan head bertambah sebanyak size.",
      en: "size is computed once at the start of a level, so vertices added during that level are not processed yet. Every turn of the while loop uses up exactly one level, and head grows by size.",
    },
    task: {
      type: "trace",
      code: `graph = [[3, 2, 1], [], [5, 4], [4], [6], [], []]
seen = {0}
queue = [0]
head = 0
while head < len(queue):
    size = len(queue) - head
    for _ in range(size):
        for v in graph[queue[head]]:
            if v not in seen:
                seen.add(v)
                queue.append(v)
        head += 1
    print(size)`,
      checkpoints: [
        { line: 13, visit: 1, variables: ["size", "head", "queue"] },
        { line: 13, visit: 2, variables: ["size", "head", "queue"] },
        { line: 13, visit: 3, variables: ["size", "head", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-1-stack-swap",
    prompt: {
      id: "Program ini mirip BFS, tetapi mengambil vertex dengan pop(), yaitu dari belakang list.",
      en: "This program looks like BFS, but takes vertices with pop(), from the back of the list.",
    },
    code: `graph = [[2, 1], [3], [4], [], []]
seen = {0}
todo = [0]
while todo:
    u = todo.pop()
    print(u)
    for v in graph[u]:
        if v not in seen:
            seen.add(v)
            todo.append(v)`,
    choices: [
      {
        prompt: { id: "Urutan yang dicetak", en: "The order printed" },
        options: [
          { id: "0, 1, 3, 2, 4", en: "0, 1, 3, 2, 4" },
          { id: "0, 2, 1, 4, 3", en: "0, 2, 1, 4, 3" },
          { id: "0, 2, 4, 1, 3", en: "0, 2, 4, 1, 3" },
        ],
      },
    ],
    explanation: {
      id: "pop() membuat list menjadi stack: yang terakhir ditemukan diproses lebih dulu. Setelah 0, vertex 1 diambil sebelum 2, lalu langsung turun ke 3. Urutannya tidak lagi level demi level, karena itu BFS harus memakai queue.",
      en: "pop() turns the list into a stack: what was found last is processed first. After 0, vertex 1 is taken before 2, and then it goes straight down to 3. The order is no longer level by level, which is why BFS needs a queue.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "python-bfs-1-level-of",
    prompt: {
      id: "Graph ini berarah. BFS mulai dari vertex 0.",
      en: "This graph is directed. BFS starts at vertex 0.",
    },
    code: `graph = [
    [2, 1],  # 0
    [3],     # 1
    [4],     # 2
    [0],     # 3
    [1],     # 4
]`,
    choices: [
      {
        prompt: { id: "Level vertex 3", en: "The level of vertex 3" },
        options: [
          { id: "4", en: "4" },
          { id: "1", en: "1" },
          { id: "2", en: "2" },
        ],
      },
      {
        prompt: { id: "Vertex di level 2", en: "The vertices on level 2" },
        options: [
          { id: "Hanya 4", en: "Only 4" },
          { id: "4 dan 3", en: "4 and 3" },
          { id: "4 dan 1", en: "4 and 1" },
        ],
      },
    ],
    explanation: {
      id: "Level adalah jumlah edge paling sedikit. Ada edge langsung 0 -> 1, jadi 1 di level 1 dan 3 di level 2, walaupun jalur 0, 2, 4, 1, 3 lebih panjang. Vertex 4 juga di level 2, lewat 2.",
      en: "A level is the fewest number of edges. There is a direct edge 0 -> 1, so 1 is on level 1 and 3 on level 2, although the route 0, 2, 4, 1, 3 is longer. Vertex 4 is on level 2 too, through 2.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "python-bfs-1-fix-start-mark",
    prompt: {
      id: "count_reachable(graph, start) harus mengembalikan banyaknya vertex yang bisa dicapai dari start, termasuk start. Graph boleh punya cycle. Kode ini salah, perbaiki.",
      en: "count_reachable(graph, start) should return the number of vertices reachable from start, including start. The graph may have cycles. This code is wrong, fix it.",
    },
    starter: `def count_reachable(graph, start):
    seen = set()
    queue = [start]
    head = 0
    while head < len(queue):
        for v in graph[queue[head]]:
            if v not in seen:
                seen.add(v)
                queue.append(v)
        head += 1
    return len(queue)`,
    solution: `def count_reachable(graph, start):
    seen = {start}
    queue = [start]
    head = 0
    while head < len(queue):
        for v in graph[queue[head]]:
            if v not in seen:
                seen.add(v)
                queue.append(v)
        head += 1
    return len(queue)`,
    explanation: {
      id: "start sudah ada di queue tetapi belum ditandai. Kalau ada jalan kembali ke start, ia masuk queue untuk kedua kalinya dan terhitung dua kali. Masukkan start ke seen sejak awal.",
      en: "start is already in the queue but not marked. When some path leads back to it, it enters the queue a second time and is counted twice. Put start in seen from the beginning.",
    },
    task: {
      type: "code",
      tests: [
        { call: "count_reachable([[1], [0]], 0)", expected: "2" },
        { call: "count_reachable([[1], [2], []], 0)", expected: "3" },
        { call: "count_reachable([[]], 0)", expected: "1", hidden: true },
        { call: "count_reachable([[0]], 0)", expected: "1", hidden: true },
        { call: "count_reachable([[1, 2], [0, 2], [0, 1], []], 1)", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-1-nearest-target",
    prompt: {
      id: `${rules.id} Tulis nearest_target(graph, start, targets) yang mengembalikan vertex pertama dalam urutan BFS dari start yang ada di targets. start sendiri juga dihitung. Jika tidak ada target yang bisa dicapai, kembalikan -1.`,
      en: `${rules.en} Write nearest_target(graph, start, targets), which returns the first vertex in BFS order from start that is in targets. start itself counts too. If no target can be reached, return -1.`,
    },
    starter: `def nearest_target(graph, start, targets):
    pass`,
    solution: `def nearest_target(graph, start, targets):
    seen = {start}
    queue = [start]
    head = 0
    while head < len(queue):
        u = queue[head]
        if u in targets:
            return u
        for v in graph[u]:
            if v not in seen:
                seen.add(v)
                queue.append(v)
        head += 1
    return -1`,
    explanation: {
      id: "BFS memproses vertex dari yang terdekat, jadi target pertama yang keluar dari queue adalah yang paling dekat. Urutan isi targets tidak menentukan apa-apa. Pencarian ke dalam bisa lebih dulu menemukan target yang jauh.",
      en: "BFS processes vertices from the nearest one, so the first target to leave the queue is a closest one. The order inside targets decides nothing. A depth first search could find a far target first.",
    },
    task: {
      type: "code",
      tests: [
        { call: "nearest_target([[1, 2], [3], [], []], 0, [3, 2])", expected: "2" },
        { call: "nearest_target([[1], [], [0]], 0, [2])", expected: "-1" },
        { call: "nearest_target([[1], [0]], 0, [0])", expected: "0", hidden: true },
        { call: "nearest_target([[2, 1], [], []], 0, [1, 2])", expected: "2", hidden: true },
        { call: "nearest_target([[1], [2], [3], []], 0, [])", expected: "-1", hidden: true },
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

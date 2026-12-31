import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bfs-2" };

const questions: Question[] = [
  {
    ...base,
    id: "python-bfs-2-dist-trace",
    prompt: {
      id: "Edge tidak berarah dan tanpa bobot. dist[v] bernilai -1 selama v belum ditemukan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [0, 1].",
      en: "The edges are undirected and unweighted. dist[v] is -1 while v has not been found. Fill in the variables right after the given line has run. Write a list like [0, 1].",
    },
    explanation: {
      id: "Jarak neighbor baru adalah jarak u ditambah 1, dan diisi sekali saja. Vertex 4 mendapat jarak 2 lewat vertex 2. Saat vertex 1 diproses, dist[4] bukan -1 lagi, jadi tidak berubah.",
      en: "The distance of a new neighbor is the distance of u plus 1, and it is set only once. Vertex 4 gets distance 2 through vertex 2. When vertex 1 is processed, dist[4] is no longer -1, so it does not change.",
    },
    task: {
      type: "trace",
      code: `from collections import deque

graph = [[2, 1], [0, 4], [0, 4], [4], [2, 1, 3]]
dist = [0, -1, -1, -1, -1]
queue = deque([0])
while queue:
    u = queue.popleft()
    for v in graph[u]:
        if dist[v] == -1:
            dist[v] = dist[u] + 1
            queue.append(v)
print(dist)`,
      checkpoints: [
        { line: 11, visit: 2, variables: ["u", "dist"] },
        { line: 11, visit: 3, variables: ["u", "dist"] },
        { line: 11, visit: 4, variables: ["u", "dist"] },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-2-which-path",
    prompt: {
      id: "BFS mulai dari 0. parent[v] diisi saat v pertama kali ditemukan, dan neighbor diperiksa sesuai urutan list. Jalur ke 4 dibaca dengan mengikuti parent.",
      en: "BFS starts at 0. parent[v] is set when v is first found, and neighbors are checked in list order. The path to 4 is read by following parent.",
    },
    code: `graph = [
    [3, 1],     # 0
    [0, 2],     # 1
    [1, 3, 4],  # 2
    [0, 2],     # 3
    [2],        # 4
]`,
    choices: [
      {
        prompt: { id: "parent[2]", en: "parent[2]" },
        options: [
          { id: "1", en: "1" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Jalur terpendek yang dihasilkan", en: "The shortest path produced" },
        options: [
          { id: "0, 3, 2, 4", en: "0, 3, 2, 4" },
          { id: "0, 1, 2, 4", en: "0, 1, 2, 4" },
          { id: "0, 4", en: "0, 4" },
        ],
      },
    ],
    explanation: {
      id: "Dari 0, vertex 3 masuk queue sebelum 1, sehingga 3 yang pertama menemukan 2. Ada dua jalur terpendek berpanjang 3 edge, dan urutan neighbor menentukan mana yang dipilih.",
      en: "From 0, vertex 3 enters the queue before 1, so 3 is the one that first finds 2. There are two shortest paths with 3 edges, and neighbor order decides which one is picked.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "python-bfs-2-steps",
    prompt: {
      id: "graph adalah adjacency list tanpa bobot, boleh berarah. Tulis steps(graph, start, goal) yang mengembalikan jumlah edge paling sedikit dari start ke goal. Jika start sama dengan goal, hasilnya 0. Jika goal tidak bisa dicapai, hasilnya -1. Kedua vertex selalu ada.",
      en: "graph is an unweighted adjacency list and may be directed. Write steps(graph, start, goal), which returns the fewest edges from start to goal. If start equals goal, the result is 0. If goal cannot be reached, the result is -1. Both vertices always exist.",
    },
    starter: `from collections import deque

def steps(graph, start, goal):
    pass`,
    solution: `from collections import deque

def steps(graph, start, goal):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        u = queue.popleft()
        if u == goal:
            return dist[u]
        for v in graph[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                queue.append(v)
    return -1`,
    explanation: {
      id: "BFS menemukan vertex berurutan menurut jarak, jadi saat goal keluar dari queue jaraknya sudah minimum. Menghitung banyaknya vertex yang sudah diproses bukan jarak.",
      en: "BFS finds vertices in order of distance, so when goal leaves the queue its distance is already the smallest. The number of vertices processed so far is not the distance.",
    },
    task: {
      type: "code",
      tests: [
        { call: "steps([[1, 2], [3], [3], []], 0, 3)", expected: "2" },
        { call: "steps([[1], []], 1, 0)", expected: "-1" },
        { call: "steps([[]], 0, 0)", expected: "0", hidden: true },
        { call: "steps([[1, 3], [2], [4], [4], []], 0, 4)", expected: "2", hidden: true },
        { call: "steps([[1], [2], [0], []], 0, 3)", expected: "-1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-2-grid-output",
    prompt: {
      id: "Pada grid, 0 adalah jalan dan 1 adalah tembok. Gerak hanya ke bawah, atas, kanan, dan kiri. Tulis semua output program, satu baris per print().",
      en: "In the grid, 0 is open and 1 is a wall. Moves go only down, up, right and left. Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Sel dicetak saat keluar dari queue, beserta jaraknya. Arah diperiksa dengan urutan bawah, atas, kanan, kiri. Tembok di (1, 0) dan (1, 1) memaksa jalur ke kanan dulu, sehingga sel (2, 0) baru dicapai pada jarak 6. Syarat 0 <= nr < 3 penting, karena index -1 di Python membaca dari belakang.",
      en: "A cell is printed when it leaves the queue, with its distance. Directions are checked in the order down, up, right, left. The walls at (1, 0) and (1, 1) force the route right first, so cell (2, 0) is reached only at distance 6. The check 0 <= nr < 3 matters, because index -1 in Python reads from the end.",
    },
    task: {
      type: "output",
      code: `from collections import deque

grid = [[0, 0, 0], [1, 1, 0], [0, 0, 0]]
moves = [(1, 0), (-1, 0), (0, 1), (0, -1)]
seen = {(0, 0)}
queue = deque([(0, 0, 0)])
while queue:
    r, c, d = queue.popleft()
    print(r, c, d)
    for dr, dc in moves:
        nr, nc = r + dr, c + dc
        if 0 <= nr < 3 and 0 <= nc < 3:
            if grid[nr][nc] == 0 and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append((nr, nc, d + 1))`,
    },
  },
  {
    ...base,
    id: "python-bfs-2-weights",
    prompt: {
      id: "Graph berarah dengan bobot: 0 -> 1 berbobot 9, 0 -> 2 berbobot 2, dan 2 -> 1 berbobot 3. Jarak adalah jumlah bobot. BFS biasa mengabaikan bobot.",
      en: "A directed weighted graph: 0 -> 1 has weight 9, 0 -> 2 has weight 2 and 2 -> 1 has weight 3. Distance is the sum of weights. Plain BFS ignores weights.",
    },
    choices: [
      {
        prompt: { id: "Jalur ke 1 yang ditemukan BFS", en: "The path to 1 that BFS finds" },
        options: [
          { id: "0, 2, 1", en: "0, 2, 1" },
          { id: "0, 1", en: "0, 1" },
          { id: "Tidak ada jalur", en: "No path" },
        ],
      },
      {
        prompt: { id: "Jarak terkecil yang sebenarnya ke 1", en: "The true smallest distance to 1" },
        options: [
          { id: "9", en: "9" },
          { id: "2", en: "2" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "BFS meminimalkan jumlah edge, jadi ia memilih edge langsung yang hanya satu langkah. Total bobot jalur itu 9, padahal lewat 2 hanya 2 + 3 = 5. BFS benar untuk jarak hanya jika semua edge sama beratnya.",
      en: "BFS minimizes the number of edges, so it picks the direct edge, which is one step. That path weighs 9, while going through 2 costs only 2 + 3 = 5. BFS gives correct distances only when all edges weigh the same.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "python-bfs-2-grid-steps",
    prompt: {
      id: "grid berisi 0 (jalan) dan 1 (tembok), dengan semua baris sama panjang dan minimal satu sel. Tulis grid_steps(grid) yang mengembalikan jumlah langkah paling sedikit dari sel kiri atas ke sel kanan bawah, bergerak hanya ke atas, bawah, kiri, atau kanan lewat sel 0. Jika tidak bisa, termasuk saat sel awal atau tujuan adalah tembok, kembalikan -1.",
      en: "grid holds 0 (open) and 1 (wall), all rows have the same length and there is at least one cell. Write grid_steps(grid), which returns the fewest moves from the top left cell to the bottom right cell, moving only up, down, left or right through 0 cells. If that is impossible, including when the start or goal is a wall, return -1.",
    },
    starter: `from collections import deque

def grid_steps(grid):
    pass`,
    solution: `from collections import deque

def grid_steps(grid):
    if grid[0][0] == 1:
        return -1
    rows, cols = len(grid), len(grid[0])
    seen = {(0, 0)}
    queue = deque([(0, 0, 0)])
    while queue:
        r, c, d = queue.popleft()
        if r == rows - 1 and c == cols - 1:
            return d
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append((nr, nc, d + 1))
    return -1`,
    explanation: {
      id: "Sel adalah vertex, dan sel bebas yang bersebelahan terhubung oleh edge. BFS memberi jumlah langkah minimum. Hanya bergerak ke kanan dan bawah tidak cukup, karena jalur bisa harus naik atau mundur.",
      en: "Cells are vertices, and neighboring open cells are linked by edges. BFS gives the fewest moves. Moving only right and down is not enough, because a route may have to go up or back.",
    },
    task: {
      type: "code",
      tests: [
        { call: "grid_steps([[0, 0], [1, 0]])", expected: "2" },
        { call: "grid_steps([[0, 1], [1, 0]])", expected: "-1" },
        { call: "grid_steps([[0]])", expected: "0", hidden: true },
        { call: "grid_steps([[1, 0]])", expected: "-1", hidden: true },
        { call: "grid_steps([[0, 0], [0, 1]])", expected: "-1", hidden: true },
        { call: "grid_steps([[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]])", expected: "10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-2-shortcut-path",
    prompt: {
      id: "Graph ini rantai tidak berarah 0, 1, 2, dan seterusnya, ditambah satu edge pintas dari 0 ke k. Program mencari jalur terpendek ke vertex terakhir. Tulis semua output program, satu baris per print().",
      en: "This graph is an undirected chain 0, 1, 2 and so on, plus one shortcut edge from 0 to k. The program looks for the shortest path to the last vertex. Write everything the program prints, one line per print().",
    },
    ...varying(
      [8, 5],
      (int) => {
        const n = int(7, 11);
        return [n, int(3, n - 2)];
      },
      ([n, k]) => ({
        explanation: {
          id: `Lewat edge pintas, BFS menemukan ${k} hanya satu langkah dari 0, lalu maju sampai ${n - 1}. Jalurnya punya ${n - k} edge, padahal lewat rantai saja ${n - 1} edge. Vertex 1 ada di rantai tetapi tidak ada di jalur terpendek.`,
          en: `Through the shortcut, BFS finds ${k} just one step from 0, then moves on to ${n - 1}. That path has ${n - k} edges, while the chain alone needs ${n - 1}. Vertex 1 is on the chain but not on the shortest path.`,
        },
        task: {
          type: "output",
          code: `n = ${n}
k = ${k}
graph = [[] for _ in range(n)]
for i in range(1, n):
    graph[i - 1].append(i)
    graph[i].append(i - 1)
graph[0].append(k)
graph[k].append(0)
parent = [-1] * n
queue = [0]
head = 0
while head < len(queue):
    for v in graph[queue[head]]:
        if v != 0 and parent[v] == -1:
            parent[v] = queue[head]
            queue.append(v)
    head += 1
path = []
v = n - 1
while v != -1:
    path.append(v)
    v = parent[v]
path.reverse()
print(path)
print(len(path) - 1)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bfs-2-one-way",
    prompt: {
      id: "Edge graph ini berarah dan hanya menunjuk dari i ke i + 1. BFS mulai dari s. Tulis semua output program, satu baris per print().",
      en: "The edges of this graph are directed and only point from i to i + 1. BFS starts at s. Write everything the program prints, one line per print().",
    },
    ...varying(
      [6, 3],
      (int) => {
        const n = int(5, 10);
        return [n, int(2, n - 2)];
      },
      ([n, s]) => ({
        explanation: {
          id: `Vertex di bawah ${s} tidak bisa dicapai karena edge hanya menunjuk ke angka yang lebih besar, jadi jaraknya tetap -1. Jarak ${s} ke dirinya sendiri adalah 0, dan vertex ${n - 1} berjarak ${n - 1 - s}.`,
          en: `Vertices below ${s} cannot be reached because edges only point to larger numbers, so their distance stays -1. The distance from ${s} to itself is 0, and vertex ${n - 1} is ${n - 1 - s} away.`,
        },
        task: {
          type: "output",
          code: `n = ${n}
s = ${s}
graph = [[] for _ in range(n)]
for i in range(n - 1):
    graph[i].append(i + 1)
dist = [-1] * n
dist[s] = 0
queue = [s]
head = 0
while head < len(queue):
    for v in graph[queue[head]]:
        if dist[v] == -1:
            dist[v] = dist[queue[head]] + 1
            queue.append(v)
    head += 1
print(dist)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bfs-2-two-sources",
    prompt: {
      id: "BFS ini mulai dengan dua vertex sekaligus di queue: 0 dan b, keduanya berjarak 0. Graph-nya rantai 0 sampai n - 1. Tulis semua output program, satu baris per print().",
      en: "This BFS starts with two vertices in the queue at once: 0 and b, both at distance 0. The graph is a chain from 0 to n - 1. Write everything the program prints, one line per print().",
    },
    ...varying(
      [9, 6],
      (int) => {
        const n = int(7, 11);
        return [n, int(3, n - 2)];
      },
      ([n, b]) => ({
        explanation: {
          id: `Karena kedua sumber masuk queue dengan jarak 0, tiap vertex mendapat jarak ke sumber yang paling dekat. Vertex 1 berjarak 1 dari 0, sedangkan vertex ${n - 1} berjarak ${n - 1 - b} dari ${b}. Cukup satu BFS, tidak perlu dua.`,
          en: `Because both sources enter the queue at distance 0, every vertex gets the distance to the nearest source. Vertex 1 is 1 away from 0, while vertex ${n - 1} is ${n - 1 - b} away from ${b}. One BFS is enough, two are not needed.`,
        },
        task: {
          type: "output",
          code: `n = ${n}
b = ${b}
dist = [-1] * n
dist[0] = 0
dist[b] = 0
queue = [0, b]
head = 0
while head < len(queue):
    u = queue[head]
    head += 1
    for v in [u - 1, u + 1]:
        if 0 <= v < n and dist[v] == -1:
            dist[v] = dist[u] + 1
            queue.append(v)
print(dist)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bfs-2-parent-trace",
    prompt: {
      id: "Graph ini berarah. parent[v] bernilai -1 selama v belum ditemukan, dan neighbor diperiksa sesuai urutan daftar. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "This graph is directed. parent[v] is -1 while v has not been found, and neighbors are checked in list order. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    explanation: {
      id: "parent diisi sekali, oleh vertex yang pertama menemukan. Vertex 4 ditemukan dari vertex 1. Vertex lain yang juga punya edge ke sana datang belakangan dan tidak mengubahnya.",
      en: "parent is set once, by the vertex that finds it first. Vertex 4 is found from vertex 1. Another vertex with an edge to it comes later and does not change it.",
    },
    task: {
      type: "trace",
      code: `from collections import deque

graph = [[1, 2], [4], [3, 4], [], [3]]
parent = [-1, -1, -1, -1, -1]
seen = {0}
queue = deque([0])
while queue:
    u = queue.popleft()
    for v in graph[u]:
        if v not in seen:
            seen.add(v)
            parent[v] = u
            queue.append(v)
print(parent)`,
      checkpoints: [
        { line: 13, visit: 2, variables: ["u", "parent"] },
        { line: 13, visit: 3, variables: ["u", "parent"] },
        { line: 13, visit: 4, variables: ["u", "parent"] },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-2-walk-back",
    prompt: {
      id: "parent sudah diisi oleh BFS dari vertex 0. Program membaca jalur ke sebuah tujuan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "parent has been filled by a BFS from vertex 0. The program reads the path to a goal. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    explanation: {
      id: "Jalur dibaca mundur: dari tujuan 2, ikuti parent sampai -1. Karena itu path terisi dari tujuan ke awal, dan baru setelah dibalik menjadi 0, 3, 1, 4, 5, 2. Index list adalah vertex, isinya vertex sebelumnya.",
      en: "The path is read backwards: from the goal 2, follow parent until -1. So path fills from goal to start, and only after reversing it becomes 0, 3, 1, 4, 5, 2. The list index is a vertex, the value is the one before it.",
    },
    task: {
      type: "trace",
      code: `parent = [-1, 3, 5, 0, 1, 4]
path = []
v = 2
while v != -1:
    path.append(v)
    v = parent[v]
path.reverse()
print(path)`,
      checkpoints: [
        { line: 6, visit: 2, variables: ["v", "path"] },
        { line: 6, visit: 3, variables: ["v", "path"] },
        { line: 6, visit: 4, variables: ["v", "path"] },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-2-direction",
    prompt: {
      id: "Graph ini berarah dan tanpa bobot. Jarak dihitung dalam jumlah edge.",
      en: "This graph is directed and unweighted. Distance is counted in edges.",
    },
    code: `graph = [
    [2],     # 0
    [0],     # 1
    [1, 3],  # 2
    [0],     # 3
]`,
    choices: [
      {
        prompt: { id: "Jarak dari 1 ke 0", en: "Distance from 1 to 0" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "Tidak bisa dicapai", en: "Cannot be reached" },
        ],
      },
      {
        prompt: { id: "Jarak dari 0 ke 1", en: "Distance from 0 to 1" },
        options: [
          { id: "1", en: "1" },
          { id: "Tidak bisa dicapai", en: "Cannot be reached" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Ada edge langsung 1 -> 0, jadi jaraknya 1. Arah sebaliknya tidak boleh memakai edge itu dan harus lewat 0, 2, 1, yaitu 2 edge. Pada graph berarah jarak bolak-balik bisa berbeda.",
      en: "There is a direct edge 1 -> 0, so that distance is 1. The other way cannot use that edge and has to go 0, 2, 1, which is 2 edges. In a directed graph the two distances can differ.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "python-bfs-2-number-puzzle",
    prompt: {
      id: "Mulai dari angka 1. Satu langkah adalah tambah 1 atau kali 3. Berapa langkah paling sedikit untuk sampai ke 19? Anggap tiap angka sebagai vertex dan tiap langkah sebagai edge.",
      en: "Start at the number 1. One step is either add 1 or multiply by 3. What is the fewest number of steps to reach 19? Treat every number as a vertex and every step as an edge.",
    },
    choices: [
      {
        prompt: { id: "Jumlah langkah paling sedikit", en: "Fewest number of steps" },
        options: [
          { id: "12", en: "12" },
          { id: "4", en: "4" },
          { id: "18", en: "18" },
        ],
      },
      {
        prompt: { id: "Jalur yang terpendek", en: "The shortest path" },
        options: [
          { id: "1, 3, 9, 10, ..., 19", en: "1, 3, 9, 10, ..., 19" },
          { id: "1, 3, 9, 18, 19", en: "1, 3, 9, 18, 19" },
          { id: "1, 2, 6, 18, 19", en: "1, 2, 6, 18, 19" },
        ],
      },
    ],
    explanation: {
      id: "BFS memeriksa semua angka yang berjarak 1 langkah, lalu 2, dan seterusnya, sehingga menemukan 1, 2, 6, 18, 19 dengan 4 langkah. Mengalikan sedini mungkin (1, 3, 9, 10, ..., 19) butuh 12 langkah. Pilihan kedua memakai lompatan 9 ke 18, yang bukan satu langkah.",
      en: "BFS checks every number 1 step away, then 2, and so on, so it finds 1, 2, 6, 18, 19 with 4 steps. Multiplying as early as possible (1, 3, 9, 10, ..., 19) takes 12 steps. The second option jumps from 9 to 18, which is not one step.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "python-bfs-2-fix-path",
    prompt: {
      id: "shortest_path(graph, start, goal) harus mengembalikan jalur terpendek dari start ke goal, termasuk keduanya, dengan neighbor diperiksa sesuai urutan daftar. Jika goal tidak bisa dicapai, hasilnya kosong. Graph punya paling banyak 100 vertex. Kode ini salah, perbaiki.",
      en: "shortest_path(graph, start, goal) should return the shortest path from start to goal, including both, with neighbors checked in list order. If goal cannot be reached, the result is empty. The graph has at most 100 vertices. This code is wrong, fix it.",
    },
    starter: `def shortest_path(graph, start, goal):
    parent = [-1] * len(graph)
    seen = {start}
    queue = [start]
    head = 0
    while head < len(queue):
        for v in graph[queue[head]]:
            if v not in seen:
                seen.add(v)
                parent[v] = queue[head]
                queue.append(v)
        head += 1
    path = []
    v = goal
    while v != start and v != -1:
        path.append(v)
        v = parent[v]
    path.reverse()
    return path`,
    solution: `def shortest_path(graph, start, goal):
    parent = [-1] * len(graph)
    seen = {start}
    queue = [start]
    head = 0
    while head < len(queue):
        for v in graph[queue[head]]:
            if v not in seen:
                seen.add(v)
                parent[v] = queue[head]
                queue.append(v)
        head += 1
    path = []
    if goal not in seen:
        return path
    v = goal
    while v != -1:
        path.append(v)
        v = parent[v]
    path.reverse()
    return path`,
    explanation: {
      id: "Loop yang berhenti di start tidak pernah memasukkan start ke jalur. Ikuti parent sampai -1. Tetapi parent milik tujuan yang tidak ditemukan juga -1, jadi periksa dulu apakah goal pernah ditemukan.",
      en: "A loop that stops at start never adds start to the path. Follow parent until -1. But a goal that was never found also has parent -1, so first check whether goal was found.",
    },
    task: {
      type: "code",
      tests: [
        { call: "shortest_path([[1], [2], []], 0, 2)", expected: "[0, 1, 2]" },
        { call: "shortest_path([[2, 1], [3], [3], []], 0, 3)", expected: "[0, 2, 3]" },
        { call: "shortest_path([[]], 0, 0)", expected: "[0]", hidden: true },
        { call: "shortest_path([[1], [], []], 0, 2)", expected: "[]", hidden: true },
        { call: "shortest_path([[1], [0], [1]], 2, 0)", expected: "[2, 1, 0]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bfs-2-count-at-distance",
    prompt: {
      id: "graph adalah adjacency list tanpa bobot dengan paling banyak 100 vertex, boleh berarah. Tulis count_at_distance(graph, start, k) yang mengembalikan banyaknya vertex yang jarak terpendeknya dari start tepat k edge. Jarak start ke dirinya sendiri adalah 0, dan k tidak negatif.",
      en: "graph is an unweighted adjacency list with at most 100 vertices and may be directed. Write count_at_distance(graph, start, k), which returns how many vertices have a shortest distance of exactly k edges from start. The distance from start to itself is 0, and k is not negative.",
    },
    starter: `def count_at_distance(graph, start, k):
    pass`,
    solution: `def count_at_distance(graph, start, k):
    dist = [-1] * len(graph)
    dist[start] = 0
    queue = [start]
    count = 0
    head = 0
    while head < len(queue):
        u = queue[head]
        head += 1
        if dist[u] == k:
            count += 1
        for v in graph[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                queue.append(v)
    return count`,
    explanation: {
      id: "Hitung vertex yang dist-nya sama dengan k. Jarak diisi sekali, yaitu saat pertama ditemukan, sehingga vertex yang juga bisa dicapai lewat jalur lebih panjang tidak dihitung pada jarak yang panjang itu.",
      en: "Count the vertices whose dist equals k. A distance is set once, when the vertex is first found, so a vertex that can also be reached by a longer route is not counted at that longer distance.",
    },
    task: {
      type: "code",
      tests: [
        { call: "count_at_distance([[1, 2], [3], [3], []], 0, 1)", expected: "2" },
        { call: "count_at_distance([[1, 2], [2], []], 0, 2)", expected: "0" },
        { call: "count_at_distance([[1, 2], [3], [4], [], []], 0, 2)", expected: "2", hidden: true },
        { call: "count_at_distance([[]], 0, 0)", expected: "1", hidden: true },
        { call: "count_at_distance([[1], [2], [0]], 1, 2)", expected: "1", hidden: true },
        { call: "count_at_distance([[1], []], 0, 5)", expected: "0", hidden: true },
      ],
    },
  },
];

export const bfs2: LevelContent = {
  lesson: {
    level: "bfs-2",
    sections: [
      {
        title: { id: "Langkah paling sedikit", en: "The fewest steps" },
        body: {
          id: "Bayangkan kamu naik kereta dan ingin melewati stasiun sesedikit mungkin. Kamu cek semua stasiun yang berjarak satu pemberhentian, lalu dua, lalu tiga. Saat tujuan muncul pertama kali, tidak mungkin ada jalur yang lebih pendek.\n\nBFS memproses vertex berurutan menurut jarak. Karena itu pada graph tanpa bobot, BFS memberi jarak terpendek dalam jumlah edge.",
          en: "Imagine you ride a train and want to pass as few stations as possible. You check every station one stop away, then two, then three. When your destination first appears, no shorter route can exist.\n\nBFS processes vertices in order of distance. So on an unweighted graph, BFS gives the shortest distance counted in edges.",
        },
      },
      {
        title: { id: "Menyimpan jarak dan parent", en: "Keeping distance and parent" },
        body: {
          id: "List `dist` menyimpan jarak dan sekaligus menjadi catatan visited: -1 berarti belum ditemukan. List `parent` menyimpan dari mana vertex pertama kali ditemukan.\n\nDi program ini, 3 ditemukan dari 1, sehingga `parent[3]` = 1 dan `dist[3]` = 2. Untuk membaca jalur, mulai dari tujuan, ikuti `parent` sampai -1, lalu balik urutannya dengan `path[::-1]`. Hasilnya 0, 1, 3.\n\nJalur 0, 2, 3 sama pendeknya. Yang terpilih bergantung pada urutan neighbor.",
          en: "The list `dist` keeps distances and also serves as the visited record: -1 means not found yet. The list `parent` keeps where a vertex was first found from.\n\nIn this program, 3 is found from 1, so `parent[3]` = 1 and `dist[3]` = 2. To read the path, start at the goal, follow `parent` until -1, then reverse the order with `path[::-1]`. The result is 0, 1, 3.\n\nThe path 0, 2, 3 is just as short. Which one is picked depends on neighbor order.",
        },
        code: `from collections import deque

graph = [[1, 2], [3], [3], []]
dist = [0, -1, -1, -1]
parent = [-1, -1, -1, -1]
queue = deque([0])
while queue:
    u = queue.popleft()
    for v in graph[u]:
        if dist[v] == -1:
            dist[v] = dist[u] + 1
            parent[v] = u
            queue.append(v)
path = []
v = 3
while v != -1:
    path.append(v)
    v = parent[v]
print(dist[3], path[::-1])`,
      },
      {
        title: { id: "Grid juga graph", en: "A grid is a graph too" },
        body: {
          id: "Pada grid, setiap sel adalah vertex, dan sel bebas yang bersebelahan dihubungkan edge. Kamu tidak perlu membangun adjacency list. Cukup hitung empat arah dari sel saat ini.\n\nUntuk setiap arah, periksa tiga hal: masih di dalam grid, bukan tembok, dan belum dikunjungi. Cek batas dulu, misalnya `0 <= nr < rows`. Di Python, `grid[-1]` tidak error tetapi membaca baris terakhir. Simpan sel yang sudah dikunjungi sebagai tuple `(r, c)` di dalam set. Waktunya sebanding dengan jumlah sel.",
          en: "In a grid, every cell is a vertex, and neighboring open cells are linked by edges. You do not need to build an adjacency list. Just work out the four directions from the current cell.\n\nFor each direction, check three things: still inside the grid, not a wall and not visited. Check the bounds first, for example `0 <= nr < rows`. In Python, `grid[-1]` is not an error but reads the last row. Keep visited cells as tuples `(r, c)` in a set. The time is in proportion to the number of cells.",
        },
      },
      {
        title: { id: "Kapan tidak berlaku", en: "When it does not apply" },
        body: {
          id: "BFS menghitung edge, bukan bobot. Kalau satu jalan panjangnya 10 dan dua jalan lain totalnya 3, BFS tetap memilih yang satu jalan. Untuk bobot yang berbeda kamu butuh algoritma lain, yang akan dipelajari nanti.\n\nKesalahan lain: tidak menangani tujuan yang tidak tercapai, dan lupa bahwa jarak ke diri sendiri adalah 0. Pada graph berarah, jalur hanya boleh mengikuti arah edge.\n\nBiaya BFS tetap O(V + E) dengan memori O(V).\n\nSaat menulis BFS untuk jarak, tentukan dulu tiga hal. Apa satu vertex itu? Bisa nomor, sel pada grid, atau keadaan lain. Ke mana saja kamu bisa pindah dalam satu langkah? Kapan pencarian boleh berhenti?\n\nBerhenti saat tujuan ditemukan menghemat kerja, tetapi worst case tetap harus memeriksa semua vertex yang tercapai. Uji juga kasus awal sama dengan tujuan, tujuan yang tertutup tembok, dan dua jalur yang sama panjang.",
          en: "BFS counts edges, not weights. If one road is 10 long and two other roads add up to 3, BFS still picks the single road. For differing weights you need another algorithm, which comes later.\n\nOther mistakes: not handling a goal that cannot be reached, and forgetting that the distance to itself is 0. In a directed graph, a path may only follow edge directions.\n\nThe cost of BFS stays O(V + E) with O(V) memory.\n\nWhen you write a BFS for distances, decide three things first. What is one vertex? It can be a number, a grid cell or some other state. Where can you move in one step? When may the search stop?\n\nStopping when the goal is found saves work, but the worst case still has to check every reachable vertex. Also test a start equal to the goal, a goal closed off by walls and two paths of the same length.",
        },
      },
    ],
  },
  questions,
};

import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "mixed-problems-2" };
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

const questions: Question[] = [
  {
    ...base,
    id: "python-mixed-problems-2-visit-order",
    prompt: fill,
    explanation: {
      id: "Ini breadth-first search. `head` menunjuk node yang sedang diproses, dan tetangga baru ditambahkan di belakang queue sesuai urutan daftarnya. Node 4 ditemukan dari node 1, jadi tidak dimasukkan lagi dari node 2. Biasanya queue ditulis dengan `deque` dan `popleft()`.",
      en: "This is a breadth-first search. `head` points at the node being processed, and new neighbors join the back of the queue in list order. Node 4 is found from node 1, so node 2 does not add it again. The queue is usually written with a `deque` and `popleft()`.",
    },
    task: {
      type: "trace",
      code: `graph = [[1, 2], [3, 4], [4], [], []]
queue = [0]
seen = {0}
head = 0
while head < len(queue):
    for neighbor in graph[queue[head]]:
        if neighbor not in seen:
            seen.add(neighbor)
            queue.append(neighbor)
    head += 1`,
      checkpoints: [
        { line: 9, visit: 2, variables: ["head", "queue"] },
        { line: 9, visit: 3, variables: ["head", "queue"] },
        { line: 9, visit: 4, variables: ["head", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-2-remembered",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Ini rekursi dengan memoization. `print` di dalam fungsi hanya berjalan saat sebuah nilai dihitung pertama kali, dan selesainya dari yang terkecil: 2, 3, 4, 5, lalu 6. `ways(4)` di akhir memakai nilai tersimpan tanpa `print` tambahan.",
      en: "This is recursion with memoization. The `print` inside the function runs only when a value is computed for the first time, and they finish from the smallest up: 2, 3, 4, 5, then 6. The final `ways(4)` uses the stored value without printing again.",
    },
    task: {
      type: "output",
      code: `memo = {}

def ways(n):
    if n <= 1:
        return 1
    if n in memo:
        return memo[n]
    memo[n] = ways(n - 1) + ways(n - 2)
    print(n, memo[n])
    return memo[n]

print(ways(6))
print(ways(4))`,
    },
  },
  {
    ...base,
    id: "python-mixed-problems-2-cheapest-walk",
    prompt: {
      id: "grid punya minimal satu baris dan satu kolom, dan semua baris sama panjang. Kamu mulai di kiri atas dan hanya boleh bergerak ke kanan atau ke bawah sampai kanan bawah. Tulis cheapest_walk(grid) yang mengembalikan jumlah terkecil dari semua sel yang dilewati, termasuk sel awal dan akhir. Angka boleh negatif. Mencoba semua jalur akan melewati batas operasi pada grid besar.",
      en: "grid has at least one row and one column, and all rows have the same length. You start at the top left and may only move right or down until the bottom right. Write cheapest_walk(grid), which returns the smallest sum of all cells passed, including the first and last one. Numbers may be negative. Trying every path will exceed the operation limit on a large grid.",
    },
    starter: `def cheapest_walk(grid):
    return grid[0][0]`,
    solution: `def cheapest_walk(grid):
    best = [0] * len(grid[0])
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if r == 0:
                best[c] = grid[r][c] if c == 0 else best[c - 1] + grid[r][c]
            elif c == 0:
                best[c] += grid[r][c]
            else:
                best[c] = min(best[c], best[c - 1]) + grid[r][c]
    return best[-1]`,
    explanation: {
      id: "Ini dynamic programming pada tabel. Biaya terbaik sebuah sel adalah nilainya ditambah yang lebih kecil antara biaya dari atas dan dari kiri. Selalu memilih tetangga termurah berikutnya tidak menjamin jalur termurah.",
      en: "This is dynamic programming on a table. The best cost of a cell is its value plus the smaller of the cost from above and from the left. Always stepping to the cheapest next neighbor does not guarantee the cheapest path.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapest_walk([[1, 3], [2, 1]])", expected: "4" },
        { call: "cheapest_walk([[5]])", expected: "5" },
        { call: "cheapest_walk([[1, 2, 100], [3, 100, 100], [1, 1, 1]])", expected: "7", hidden: true },
        { call: "[cheapest_walk([[1, 2, 3]]), cheapest_walk([[1], [2], [3]])]", expected: "[6, 6]", hidden: true },
        { call: "cheapest_walk([[0, -4], [2, 1]])", expected: "-3", hidden: true },
        { call: "cheapest_walk([[1] * 30 for _ in range(30)])", expected: "59", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-2-deepest",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `class Node:
    def __init__(self, left=None, right=None):
        self.left = left
        self.right = right

def measure(node):
    if node is None:
        return 0
    return 1 + max(measure(node.left), measure(node.right))

leaf = Node()
a = Node(leaf)
b = Node(right=a)
c = Node(b)
root = Node(c, leaf)
print(measure(root))`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "4", en: "4" },
          { id: "6", en: "6" },
          { id: "5", en: "5" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "Fungsi ini menghitung tinggi tree dalam jumlah node dengan DFS rekursif. Jalur terpanjang adalah root, c, b, a, leaf, yaitu 5 node. Jawaban 4 menghitung edge, bukan node.",
      en: "The function computes the height of the tree in nodes with a recursive DFS. The longest path is root, c, b, a, leaf, which is 5 nodes. The answer 4 counts edges, not nodes.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-mixed-problems-2-talks",
    prompt: fill,
    explanation: {
      id: "Ini greedy untuk interval: urutkan menurut waktu selesai, lalu ambil yang mulainya tidak lebih awal dari `end`. Interval (5, 7) mulai tepat saat (2, 5) selesai, jadi diterima karena syaratnya `>=`.",
      en: "This is greedy interval scheduling: sort by finishing time, then take each one that does not start before `end`. The interval (5, 7) starts exactly when (2, 5) ends, so it is accepted because the test is `>=`.",
    },
    task: {
      type: "trace",
      code: `talks = [(5, 7), (2, 5), (4, 6), (7, 10), (6, 8)]
talks.sort(key=lambda talk: talk[1])
end = 0
count = 0
for start, finish in talks:
    if start >= end:
        count += 1
        end = finish`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["count", "end"] },
        { line: 8, visit: 2, variables: ["count", "end"] },
        { line: 8, visit: 3, variables: ["count", "end"] },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-2-islands",
    prompt: {
      id: "Ada n kota bernomor 0 sampai n - 1 (0 <= n <= 200). Setiap pasangan [a, b] di roads adalah jalan dua arah. Jalan bisa berulang. Tulis count_regions(n, roads) yang mengembalikan banyaknya wilayah, yaitu kelompok kota yang saling terhubung langsung atau lewat kota lain.",
      en: "There are n cities numbered 0 to n - 1 (0 <= n <= 200). Each pair [a, b] in roads is a two-way road. A road may be listed more than once. Write count_regions(n, roads), which returns the number of regions, meaning groups of cities connected directly or through other cities.",
    },
    starter: `def count_regions(n, roads):
    return n - len(roads)`,
    solution: `def count_regions(n, roads):
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            x = parent[x]
        return x

    regions = n
    for a, b in roads:
        root_a = find(a)
        root_b = find(b)
        if root_a != root_b:
            parent[root_a] = root_b
            regions -= 1
    return regions`,
    explanation: {
      id: "Ini menghitung connected component, bisa dengan union find atau DFS. Jumlah wilayah berkurang hanya saat sebuah jalan menyatukan dua kelompok berbeda. Karena itu `n - len(roads)` salah saat ada siklus atau jalan berulang.",
      en: "This counts connected components, with union find or DFS. The number of regions drops only when a road joins two different groups. That is why `n - len(roads)` is wrong with cycles or repeated roads.",
    },
    task: {
      type: "code",
      tests: [
        { call: "count_regions(4, [[0, 1], [2, 3]])", expected: "2" },
        { call: "count_regions(3, [])", expected: "3" },
        { call: "count_regions(3, [[0, 1], [1, 2], [2, 0]])", expected: "1", hidden: true },
        { call: "[count_regions(0, []), count_regions(1, [])]", expected: "[0, 1]", hidden: true },
        { call: "count_regions(4, [[1, 2], [2, 1], [1, 2]])", expected: "3", hidden: true },
        { call: "count_regions(5, [[0, 1], [2, 3], [1, 3]])", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-2-right-view",
    prompt: { id: "Tulis semua output program, satu baris per print().", en: "Write everything the program prints, one line per print()." },
    ...varying(
      [5, 14, 22, 36, 41],
      (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39), int(40, 49)],
      ([a, b, c, d, e]) => {
        return {
          explanation: { id: `visit mencetak node pertama yang dicapainya di setiap kedalaman, dan anak kanan dikunjungi lebih dulu. Hasilnya nilai paling kanan di tiap tingkat. Di bawah ${c} tidak ada node, jadi ${d} dan ${e} dari sisi kiri ikut terlihat. Hanya mengikuti anak kanan akan berhenti di ${c}.`, en: `visit prints the first node it reaches at every depth, and the right child is visited first. That gives the rightmost value of each level. There is no node below ${c}, so ${d} and ${e} from the left side are seen too. Following only right children would stop at ${c}.` },
          task: { type: "output", code: `class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

tree = Node(${a}, Node(${b}, right=Node(${d}, Node(${e}))), Node(${c}))
seen = 0

def visit(node, depth):
    global seen
    if node is None:
        return
    if depth == seen:
        print(depth, node.value)
        seen += 1
    visit(node.right, depth + 1)
    visit(node.left, depth + 1)

visit(tree, 0)` },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-mixed-problems-2-finish-times",
    prompt: { id: "Tugas i butuh time[i] hari dan baru boleh mulai setelah semua tugas di needs[i] selesai. Tugas yang tidak saling menunggu dikerjakan bersamaan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].", en: "Task i takes time[i] days and may only start after every task in needs[i] is done. Tasks that do not wait for each other run at the same time. Fill in the variables right after the given line has run. Write a list like [1, 2, 3]." },
    ...varying(
      [2, 6, 1, 9, 3],
      (int) => [int(2, 4), int(5, 7), int(1, 2), int(8, 9), int(1, 4)],
      ([a, b, c, d, e]) => {
        return {
          explanation: { id: `Sebuah tugas menunggu prasyaratnya yang paling lambat, bukan jumlah semuanya. Tugas 2 mulai di hari ${b}, bukan ${a + b}. Proyek selesai di hari ${a + d + e}, yaitu jalur terpanjang: tugas 0, 3, lalu 4. Itu lebih kecil dari jumlah semua waktu, ${a + b + c + d + e}.`, en: `A task waits for its slowest prerequisite, not for the sum of them. Task 2 starts on day ${b}, not ${a + b}. The project ends on day ${a + d + e}, the longest path: task 0, 3, then 4. That is less than the sum of all times, ${a + b + c + d + e}.` },
          task: {
            type: "trace",
            code: `time = [${a}, ${b}, ${c}, ${d}, ${e}]
needs = [[], [], [0, 1], [0], [2, 3]]
finish = [0] * 5
for task in range(5):
    start = 0
    for before in needs[task]:
        start = max(start, finish[before])
    finish[task] = start + time[task]
print(max(finish))`,
            checkpoints: [
              { line: 8, visit: 3, variables: ["start", "finish"] },
              { line: 8, visit: 4, variables: ["start", "finish"] },
              { line: 8, visit: 5, variables: ["start", "finish"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-mixed-problems-2-cables",
    prompt: { id: "Setiap data cables berisi dua desa dan harga kabelnya. Program memeriksa kabel dari yang termurah, dan memakainya hanya jika kedua desa belum terhubung lewat kabel yang sudah dipakai. Tulis semua output program, satu baris per print().", en: "Every entry of cables holds two villages and the price of the cable. The program checks the cables from the cheapest one, and uses a cable only when its two villages are not yet connected by the cables already used. Write everything the program prints, one line per print()." },
    ...varying(
      [2, 3, 6, 7, 10, 11],
      (int) => [int(1, 2), int(3, 4), int(5, 6), int(7, 8), int(9, 10), int(11, 12)],
      ([p, q, r, s, t, u]) => {
        return {
          explanation: { id: `Kabel 0-2 (${s}) lebih murah dari 3-4 (${t}), tetapi dilewati karena desa 0 dan 2 sudah terhubung lewat desa 1. Kalau asal mengambil empat kabel termurah, desa 4 tidak tersambung. Union find menjawab apakah dua desa sudah satu kelompok. Totalnya ${p + q + r + t}.`, en: `Cable 0-2 (${s}) is cheaper than 3-4 (${t}), but it is skipped because villages 0 and 2 are already connected through village 1. Just taking the four cheapest cables would leave village 4 out. Union find answers whether two villages are already in one group. The total is ${p + q + r + t}.` },
          task: { type: "output", code: `cables = [(0, 1, ${q}), (3, 4, ${t}), (0, 2, ${s}), (2, 3, ${p}), (1, 3, ${u}), (1, 2, ${r})]
cables.sort(key=lambda cable: cable[2])
parent = [0, 1, 2, 3, 4]

def find(x):
    while parent[x] != x:
        x = parent[x]
    return x

total = 0
for a, b, price in cables:
    root_a = find(a)
    root_b = find(b)
    if root_a == root_b:
        continue
    parent[root_a] = root_b
    total += price
    print(a, b, price)
print(total)` },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-mixed-problems-2-maze-state",
    prompt: { id: "Di sebuah labirin berbentuk grid kamu bergerak atas, bawah, kiri, atau kanan, satu langkah per sel. Kamu mencari jalan paling murah dari pintu masuk ke pintu keluar.", en: "In a maze shaped like a grid you move up, down, left or right, one step per cell. You look for the cheapest way from the entrance to the exit." },
    choices: [
      {
        prompt: { id: "Aturan 1: boleh memecah paling banyak satu tembok, dan dicari langkah paling sedikit dengan BFS. Set visited harus mengingat apa?", en: "Rule 1: you may break at most one wall, and want the fewest steps with BFS. What must the visited set remember?" },
        options: [
          { id: "Sel dan banyak langkah sampai ke sana", en: "The cell and the number of steps to get there" },
          { id: "Sel saja", en: "The cell only" },
          { id: "Sel dan apakah jatah memecah tembok sudah dipakai", en: "The cell and whether the wall break has been used" },
          { id: "Hanya apakah jatah sudah dipakai", en: "Only whether the break has been used" },
        ],
      },
      {
        prompt: { id: "Aturan 2: boleh memecah tembok sebanyak apa pun, tetapi tiap tembok menambah 5 langkah. Cara mana yang selalu benar?", en: "Rule 2: you may break any number of walls, but each one adds 5 steps. Which method is always correct?" },
        options: [
          { id: "Dijkstra", en: "Dijkstra" },
          { id: "BFS biasa", en: "Plain BFS" },
          { id: "Union find", en: "Union find" },
          { id: "Topological sort", en: "Topological sort" },
        ],
      },
    ],
    explanation: { id: `Sampai di sel yang sama dengan jatah masih utuh berbeda dengan sampai setelah memakainya: yang pertama masih bisa menembus tembok. Kalau hanya sel yang diingat, jalan itu bisa terbuang. Pada aturan 2 langkah berbiaya 1 atau 6, jadi BFS biasa tidak lagi benar, sedangkan Dijkstra benar untuk biaya yang tidak negatif.`, en: `Reaching a cell with the break still unused differs from reaching it after using it: the first can still pass a wall. When only the cell is remembered, that way can be lost. Under rule 2 a move costs 1 or 6, so plain BFS is no longer correct, while Dijkstra is correct for costs that are not negative.` },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "python-mixed-problems-2-teams",
    prompt: { id: "Setiap daftar berisi lawan dari tiap orang. split mencoba membagi semua orang ke tim 1 dan tim 2 sehingga dua lawan tidak pernah satu tim. Tulis semua output program, satu baris per print().", en: "Each list holds the rivals of every person. split tries to put everyone into team 1 or team 2 so that two rivals are never in the same team. Write everything the program prints, one line per print()." },
    explanation: { id: `Tim diberikan bergantian: lawan seseorang selalu masuk tim yang lain. Pada lingkaran berisi 6 orang, pergantian itu pas. Pada lingkaran berisi 5 orang ada dua lawan yang terpaksa satu tim, di sini 2 dan 3. Graph bisa dibagi dua seperti ini hanya jika tidak punya cycle dengan panjang ganjil.`, en: `Teams are handed out in turn: a rival always goes to the other team. In a ring of 6 people the turns fit. In a ring of 5 people two rivals are forced into one team, here 2 and 3. A graph can be split in two like this only when it has no cycle of odd length.` },
    task: { type: "output", code: `def split(graph):
    team = [0] * len(graph)
    team[0] = 1
    queue = [0]
    for u in queue:
        for v in graph[u]:
            if team[v] == 0:
                team[v] = 3 - team[u]
                queue.append(v)
            elif team[v] == team[u]:
                return f"clash {u} {v}"
    return team

print(split([[1, 5], [2, 0], [3, 1], [4, 2], [5, 3], [0, 4]]))
print(split([[1, 4], [2, 0], [3, 1], [4, 2], [0, 3]]))` },
  },
  {
    ...base,
    id: "python-mixed-problems-2-tree-houses",
    prompt: { id: "Setiap node adalah rumah berisi uang. Dua rumah yang terhubung langsung (induk dan anak) tidak boleh diambil bersama. take adalah hasil terbaik jika node itu diambil, skip jika dilewati. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.", en: "Every node is a house holding money. Two directly connected houses (parent and child) cannot both be taken. take is the best result when the node is taken, skip when it is left. Fill in the variables right after the given line has run, for the call that runs it." },
    ...varying(
      [4, 2, 3, 2, 8],
      (int) => [int(2, 4), int(2, 3), int(2, 4), int(2, 4), int(6, 9)],
      ([a, b, c, d, e]) => {
        return {
          explanation: { id: `Anak selesai dihitung sebelum induknya. Pada node berisi ${b}, melewatinya (${c + d}) lebih baik daripada mengambilnya (${b}). Di akar, take = ${a} + ${c + d} + 0 = ${a + c + d}, tetapi skip = ${c + d} + ${e} = ${c + d + e} lebih besar. Jawaban itu memakai satu rumah di tingkat 1 dan dua di tingkat 2, jadi memilih tingkat ganjil atau genap saja akan melewatkannya.`, en: `Children are finished before their parent. At the node holding ${b}, leaving it (${c + d}) beats taking it (${b}). At the root, take = ${a} + ${c + d} + 0 = ${a + c + d}, but skip = ${c + d} + ${e} = ${c + d + e} is larger. That answer uses one house on level 1 and two on level 2, so choosing only the odd or only the even levels would miss it.` },
          task: {
            type: "trace",
            code: `class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def rob(node):
    if node is None:
        return 0, 0
    left = rob(node.left)
    right = rob(node.right)
    take = node.value + left[1] + right[1]
    skip = max(left) + max(right)
    return take, skip

tree = Node(${a}, Node(${b}, Node(${c}), Node(${d})), Node(${e}))
print(max(rob(tree)))`,
            checkpoints: [
              { line: 13, visit: 3, variables: ["take", "skip"] },
              { line: 13, visit: 4, variables: ["take", "skip"] },
              { line: 13, visit: 5, variables: ["take", "skip"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-mixed-problems-2-count-ways",
    prompt: { id: "Apa hasil mystery(graph, 8) dengan graph berarah di baris terakhir?", en: "What does mystery(graph, 8) return for the directed graph on the last line?" },
    code: `def mystery(graph, goal):
    dist = [-1] * len(graph)
    ways = [0] * len(graph)
    dist[0] = 0
    ways[0] = 1
    queue = [0]
    for u in queue:
        for v in graph[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                queue.append(v)
            if dist[v] == dist[u] + 1:
                ways[v] += ways[u]
    return ways[goal]

graph = [[1, 2, 3, 4, 5], [6], [6], [6], [7], [7], [7, 8], [8], []]`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "5", en: "5" },
          { id: "8", en: "8" },
        ],
      },
    ],
    explanation: { id: `ways[v] hanya bertambah dari node yang tepat satu langkah lebih dekat ke 0, jadi yang dihitung adalah banyaknya jalur terpendek: 5. Semua jalur ada 8, tetapi jalur lewat edge 6 -> 7 lebih panjang. Panjang jalur terpendeknya 3, dan itu disimpan di dist, bukan di ways.`, en: `ways[v] only grows from nodes exactly one step closer to 0, so it counts the shortest paths: 5. There are 8 paths in all, but those using the edge 6 -> 7 are longer. The shortest length is 3, and that is kept in dist, not in ways.` },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-mixed-problems-2-flight-limit",
    prompt: { id: "Kota bernomor 0 sampai n - 1 (1 <= n <= 50). Setiap data flights berisi asal, tujuan, dan harga (0 sampai 1000) sebuah penerbangan satu arah. cheapest_within(n, flights, start, to, k) harus mengembalikan total harga termurah untuk pergi dari kota start ke kota to dengan paling banyak k penerbangan (0 <= k <= 50), atau -1 jika tidak bisa. Kode ini salah untuk sebagian input. Perbaiki.", en: "Cities are numbered 0 to n - 1 (1 <= n <= 50). Every entry of flights holds the start, the end and the price (0 to 1000) of a one-way flight. cheapest_within(n, flights, start, to, k) must return the cheapest total price of a trip from city start to city to using at most k flights (0 <= k <= 50), or -1 when that is impossible. This code is wrong for some inputs. Fix it." },
    starter: `def cheapest_within(n, flights, start, to, k):
    cost = [float("inf")] * n
    cost[start] = 0
    for _ in range(k):
        for a, b, price in flights:
            cost[b] = min(cost[b], cost[a] + price)
    return -1 if cost[to] == float("inf") else cost[to]`,
    solution: `def cheapest_within(n, flights, start, to, k):
    cost = [float("inf")] * n
    cost[start] = 0
    for _ in range(k):
        updated = cost[:]
        for a, b, price in flights:
            updated[b] = min(updated[b], cost[a] + price)
        cost = updated
    return -1 if cost[to] == float("inf") else cost[to]`,
    explanation: { id: `Putaran ke-r harus menghitung jalan dengan paling banyak r penerbangan. Kalau harga baru langsung dipakai di putaran yang sama, beberapa penerbangan bisa tersambung dalam satu putaran dan batas k terlanggar. Baca harga dari hasil putaran sebelumnya dan tulis ke salinannya.`, en: `Round r must work out the trips with at most r flights. When a new price is used again in the same round, several flights can be chained in one round and the limit k is broken. Read the prices from the previous round and write into a copy.` },
    task: {
      type: "code",
      tests: [
        { call: "cheapest_within(3, [[0, 1, 5], [1, 2, 5], [0, 2, 20]], 0, 2, 1)", expected: "20" },
        { call: "cheapest_within(3, [[0, 1, 5], [1, 2, 5], [0, 2, 20]], 0, 2, 2)", expected: "10" },
        { call: "cheapest_within(4, [[0, 1, 1], [1, 2, 1], [2, 3, 1]], 0, 3, 2)", expected: "-1", hidden: true },
        { call: "cheapest_within(2, [], 1, 1, 0)", expected: "0", hidden: true },
        { call: "cheapest_within(3, [[0, 1, 4]], 0, 2, 5)", expected: "-1", hidden: true },
        { call: "cheapest_within(3, [[0, 1, 1], [1, 2, 1]], 0, 1, 2)", expected: "1", hidden: true },
        { call: "cheapest_within(5, [[0, 1, 2], [1, 2, 2], [2, 4, 2], [0, 3, 9], [3, 4, 9]], 0, 4, 2)", expected: "18", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-2-climb",
    prompt: { id: "grid berisi ketinggian bulat dari 0 sampai 10000, dengan 1 sampai 19 baris dan 1 sampai 19 kolom, semua baris sama panjang. Sebuah jalur mulai di sel mana pun, bergerak atas, bawah, kiri, atau kanan, dan setiap langkah harus ke sel yang LEBIH tinggi. Tulis longest_climb(grid) yang mengembalikan banyak sel pada jalur terpanjang. Mencoba semua jalur satu per satu akan melewati batas operasi pada input besar.", en: "grid holds whole number heights from 0 to 10000, with 1 to 19 rows and 1 to 19 columns, all rows equally long. A trail starts at any cell, moves up, down, left or right, and every step must go to a HIGHER cell. Write longest_climb(grid), which returns the number of cells on the longest trail. Trying every trail one by one will exceed the operation limit on large input." },
    starter: `def longest_climb(grid):
    return 1`,
    solution: `def longest_climb(grid):
    memo = [[0] * len(grid[0]) for _ in grid]

    def best_from(r, c):
        if memo[r][c] > 0:
            return memo[r][c]
        best = 1
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] > grid[r][c]:
                best = max(best, 1 + best_from(nr, nc))
        memo[r][c] = best
        return best

    return max(best_from(r, c) for r in range(len(grid)) for c in range(len(grid[0])))`,
    explanation: { id: `Panjang jalur terpanjang yang mulai di sebuah sel hanya bergantung pada sel itu, bukan pada cara sampai ke sana. Simpan hasilnya (memoization), maka setiap sel dihitung sekali: O(baris x kolom). Tidak perlu tanda visited, karena jalur yang selalu naik tidak bisa kembali.`, en: `The longest trail starting at a cell depends only on that cell, not on how you got there. Store the result (memoization), and each cell is computed once: O(rows x columns). No visited mark is needed, because a trail that always climbs cannot come back.` },
    task: {
      type: "code",
      tests: [
        { call: "longest_climb([[1, 2], [4, 3]])", expected: "4" },
        { call: "longest_climb([[7]])", expected: "1" },
        { call: "longest_climb([[5, 5], [5, 5]])", expected: "1", hidden: true },
        { call: "longest_climb([[9, 9, 4], [6, 6, 8], [2, 1, 1]])", expected: "4", hidden: true },
        { call: "longest_climb([[3, 2, 1]])", expected: "3", hidden: true },
        { call: "longest_climb([[r + c for c in range(18)] for r in range(18)])", expected: "35", hidden: true },
      ],
    },
  },
];

export const mixedProblems2: LevelContent = {
  lesson: {
    level: "mixed-problems-2",
    sections: [
      {
        title: { id: "Lihat bentuknya dulu", en: "See the shape first" },
        body: {
          id: "Peta kereta, silsilah keluarga, dan daftar tugas yang saling menunggu terlihat berbeda. Di baliknya, semuanya titik yang dihubungkan garis.\n\nSoal campuran di level ini memakai tree, graph, dan pencarian nilai terbaik. Mulailah dengan bertanya: apa titiknya, apa hubungannya, apakah hubungan itu satu arah, dan apakah tiap garis punya biaya? Tree adalah graph terhubung tanpa siklus dengan satu jalur antara dua node.",
          en: "A train map, a family tree and a list of tasks that wait for each other look different. Underneath, they are all points joined by lines.\n\nThe mixed problems in this level use trees, graphs and searches for a best value. Start by asking: what are the points, what connects them, is the connection one-way, and does each line have a cost? A tree is a connected graph without cycles, with one path between two nodes.",
        },
      },
      {
        title: { id: "Menjelajah atau mengoptimalkan", en: "Explore or optimize" },
        body: {
          id: "Kalau pertanyaannya tentang keterhubungan, DFS, BFS, atau union find bisa dipakai. Kalau tentang langkah paling sedikit tanpa bobot, pakai BFS. Kalau garisnya punya biaya tidak negatif, pakai Dijkstra. Kalau tugas punya prasyarat, pikirkan topological sort.\n\nUntuk mencari nilai terbaik dari banyak pilihan, periksa apakah submasalahnya berulang. Kalau ya, simpan hasilnya dengan memoization atau isi tabel. Greedy hanya dipakai kalau ada alasan jelas bahwa pilihan lokalnya aman.",
          en: "When the question is about connectivity, DFS, BFS or union find will do. For the fewest steps without weights, use BFS. When the lines have non-negative costs, use Dijkstra. When tasks have prerequisites, think of a topological sort.\n\nTo find the best value among many choices, check whether subproblems repeat. If they do, store their results with memoization or fill a table. Use greedy only when there is a clear reason why the local choice is safe.",
        },
      },
      {
        title: { id: "Telusuri satu contoh", en: "Trace one example" },
        body: {
          id: "Soalnya: ada anak tangga dengan biaya masing-masing. Kamu boleh naik 1 atau 2 anak tangga. Cari biaya termurah untuk berdiri di anak tangga terakhir, mulai dari yang pertama.\n\n`best[i]` berarti biaya termurah sampai anak tangga `i`. Baris 2 mengisi dua nilai awal, yaitu 5 dan 5 + 8 = 13. Baris 4 memilih yang lebih murah dari dua anak tangga sebelumnya. Untuk `i` = 2 hasilnya 5 + 2 = 7. Untuk `i` = 3 hasilnya 7 + 4 = 11. Program mencetak 11.",
          en: "The problem: each stair step has a cost. You may climb 1 or 2 steps. Find the cheapest cost to stand on the last step, starting on the first.\n\n`best[i]` means the cheapest cost to reach step `i`. Line 2 fills the two starting values, 5 and 5 + 8 = 13. Line 4 picks the cheaper of the two earlier steps. For `i` = 2 the result is 5 + 2 = 7. For `i` = 3 the result is 7 + 4 = 11. The program prints 11.",
        },
        code: `cost = [5, 8, 2, 4]
best = [cost[0], cost[0] + cost[1]]
for i in range(2, len(cost)):
    best.append(min(best[i - 1], best[i - 2]) + cost[i])
print(best[-1])`,
      },
      {
        title: { id: "Aturan kecil yang menentukan", en: "Small rules that decide" },
        body: {
          id: "Banyak jawaban salah berasal dari aturan yang tidak dibaca. Apakah tinggi tree dihitung dalam node atau edge? Apakah jalan dua arah? Apakah angka boleh negatif? Apakah graph bisa terpisah menjadi beberapa bagian?\n\nSebelum selesai, uji dengan input paling kecil, sebuah siklus, dan node yang tidak terhubung. Pada rekursi, pastikan base case tercapai.",
          en: "Many wrong answers come from a rule that was not read. Is tree height counted in nodes or edges? Are roads two-way? Can numbers be negative? Can the graph be split into several parts?\n\nBefore you finish, test the smallest input, a cycle and a node with no connections. In recursion, make sure the base case is reached.",
        },
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Tulis dulu bentuk datanya, lalu pertanyaannya: terhubung, terpendek, terurut, atau terbaik. Pilih cara yang sesuai, sebutkan biayanya, dan telusuri contoh kecil dengan tangan. Catat isi queue, stack, atau tabel setelah setiap langkah. Kalau catatanmu berbeda dari program, baris pertama yang berbeda biasanya menunjukkan salah pahammu.",
          en: "First write down the shape of the data, then the question: connected, shortest, ordered or best. Pick a matching method, state its cost and trace a small example by hand. Note the contents of the queue, stack or table after every step. When your notes differ from the program, the first differing line usually shows your misunderstanding.",
        },
      },
    ],
  },
  questions,
};

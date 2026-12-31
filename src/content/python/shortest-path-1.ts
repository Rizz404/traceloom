import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "shortest-path-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

const questions: Question[] = [
  {
    ...base,
    id: "python-shortest-path-1-fewest-or-cheapest",
    prompt: {
      id: "Edge berarah dengan bobot: A -> B (12), A -> C (3), C -> D (2), D -> B (2). Jawab untuk perjalanan dari A ke B.",
      en: "Directed weighted edges: A -> B (12), A -> C (3), C -> D (2), D -> B (2). Answer for the trip from A to B.",
    },
    choices: [
      { prompt: { id: "Total bobot termurah", en: "Cheapest total weight" }, options: options("12", "8", "7", "5") },
      {
        prompt: { id: "Jumlah edge pada jalur yang ditemukan BFS biasa", en: "Edges on the path plain BFS finds" },
        options: options("1", "2", "3"),
      },
    ],
    explanation: {
      id: "Jalur A, C, D, B berbobot 3 + 2 + 2 = 7. BFS mengabaikan bobot dan memilih edge langsung karena hanya 1 edge, padahal bobotnya 12. Edge paling sedikit belum tentu paling murah.",
      en: "The path A, C, D, B weighs 3 + 2 + 2 = 7. BFS ignores weights and takes the direct edge because it is only 1 edge, although it weighs 12. Fewest edges is not the same as cheapest.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "python-shortest-path-1-relax",
    prompt: {
      id: "Edge (source, target, weight) berarah. Relaxation memperbarui jarak jika lewat source lebih murah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Edge (source, target, weight) is directed. Relaxation updates a distance when going through source is cheaper. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "`dist[2]` awalnya 9 lewat edge langsung, lalu turun menjadi 7 lewat node 1. Setelah itu `dist[3]` dihitung dari 7, bukan dari 9. Kesalahan umum adalah memakai jarak lama.",
      en: "`dist[2]` is first 9 through the direct edge, then drops to 7 through node 1. After that `dist[3]` is computed from 7, not from 9. A common mistake is to use the old distance.",
    },
    task: {
      type: "trace",
      code: `edges = [(0, 2, 9), (0, 1, 3), (1, 2, 4), (2, 3, 2)]
dist = [0, 100, 100, 100]
for source, target, weight in edges:
    cost = dist[source] + weight
    if cost < dist[target]:
        dist[target] = cost
    print(target, dist[target])`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["cost", "dist"] },
        { line: 7, visit: 3, variables: ["cost", "dist"] },
        { line: 7, visit: 4, variables: ["cost", "dist"] },
      ],
    },
  },
  {
    ...base,
    id: "python-shortest-path-1-distances",
    prompt: {
      id: "Ada n node bernomor 0 sampai n - 1. Edge [source, target, weight] berarah dan weight tidak negatif. Lengkapi distances(n, edges, start) yang mengembalikan list berisi total bobot termurah dari start ke setiap node, dengan -1 untuk node yang tidak bisa dicapai.",
      en: "There are n nodes numbered 0 to n - 1. Edge [source, target, weight] is directed and weight is not negative. Complete distances(n, edges, start), which returns a list with the cheapest total weight from start to every node, using -1 for nodes that cannot be reached.",
    },
    starter: `import heapq

def distances(n, edges, start):
    return []`,
    solution: `import heapq

def distances(n, edges, start):
    graph = [[] for _ in range(n)]
    for source, target, weight in edges:
        graph[source].append((target, weight))
    dist = [float("inf")] * n
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for target, weight in graph[node]:
            if d + weight < dist[target]:
                dist[target] = d + weight
                heapq.heappush(heap, (dist[target], target))
    return [-1 if d == float("inf") else d for d in dist]`,
    explanation: {
      id: "Dijkstra berulang kali mengambil pasangan (jarak, node) terkecil dari heap, lalu me-relax edge keluarnya. Karena bobot tidak negatif, jarak node yang diambil pertama kali sudah final. Ubah `float(\"inf\")` menjadi -1 hanya di akhir.",
      en: "Dijkstra repeatedly takes the smallest (distance, node) pair from the heap and relaxes its outgoing edges. Since no weight is negative, the distance of a node is final the first time it is taken. Turn `float(\"inf\")` into -1 only at the end.",
    },
    task: {
      type: "code",
      tests: [
        { call: "distances(3, [[0, 1, 6], [0, 2, 1], [2, 1, 3]], 0)", expected: "[0, 4, 1]" },
        { call: "distances(3, [[0, 1, 5]], 0)", expected: "[0, 5, -1]" },
        { call: "distances(1, [], 0)", expected: "[0]", hidden: true },
        { call: "distances(3, [[0, 1, 2], [2, 1, 3]], 2)", expected: "[-1, 3, 0]", hidden: true },
        { call: "distances(3, [[0, 1, 0], [1, 2, 0], [0, 2, 8], [0, 1, 6]], 0)", expected: "[0, 0, 0]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-shortest-path-1-order",
    prompt: {
      id: "Program ini menjalankan Dijkstra pada graph berarah. graph[v] berisi pasangan (tetangga, bobot). Tulis semua output program, satu baris per print().",
      en: "This program runs Dijkstra on a directed graph. graph[v] holds pairs of (neighbor, weight). Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Heap selalu mengeluarkan jarak terkecil: node 0, lalu 2 (jarak 2), lalu 1 (jarak 5), lalu 3 (jarak 6). Entry lama `(7, 1)` dan `(11, 3)` masih ada di heap, tetapi dilewati oleh `continue` karena jaraknya sudah usang.",
      en: "The heap always gives back the smallest distance: node 0, then 2 (distance 2), then 1 (distance 5), then 3 (distance 6). The old entries `(7, 1)` and `(11, 3)` are still in the heap, but `continue` skips them because their distance is out of date.",
    },
    task: {
      type: "output",
      code: `import heapq

graph = [[(1, 7), (2, 2)], [(3, 1)], [(1, 3), (3, 9)], []]
dist = [0, 100, 100, 100]
heap = [(0, 0)]
while heap:
    d, node = heapq.heappop(heap)
    if d > dist[node]:
        continue
    print(node, d)
    for target, weight in graph[node]:
        if d + weight < dist[target]:
            dist[target] = d + weight
            heapq.heappush(heap, (dist[target], target))`,
    },
  },
  {
    ...base,
    id: "python-shortest-path-1-negative",
    prompt: {
      id: "Edge berarah: A -> B (3), A -> C (6), C -> B (-5). Versi Dijkstra ini tidak pernah mengubah jarak node yang sudah selesai. Berapa jarak B yang ia laporkan, dan berapa yang benar?",
      en: "Directed edges: A -> B (3), A -> C (6), C -> B (-5). This version of Dijkstra never changes the distance of a finished node. What distance does it report for B, and what is the correct one?",
    },
    choices: [
      { prompt: { id: "Dilaporkan", en: "Reported" }, options: options("1", "3", "6") },
      { prompt: { id: "Benar", en: "Correct" }, options: options("1", "3", "-5") },
    ],
    explanation: {
      id: "B selesai lebih dulu dengan jarak 3 karena lebih kecil daripada 6. Padahal A, C, B berbobot 6 - 5 = 1. Bobot negatif mematahkan anggapan bahwa jalur hanya bisa makin mahal.",
      en: "B is finished first with distance 3 because it is smaller than 6. But A, C, B weighs 6 - 5 = 1. A negative weight breaks the assumption that a path can only get more expensive.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "python-shortest-path-1-path",
    prompt: {
      id: "Edge [source, target, weight] berarah, weight positif, node bernomor 0 sampai n - 1, dan setiap input punya paling banyak satu jalur termurah dari start ke goal. Lengkapi cheapest_path(n, edges, start, goal) yang mengembalikan node-node jalur itu berurutan dari start sampai goal. Jika goal tidak bisa dicapai, kembalikan list kosong. Jika start sama dengan goal, kembalikan [start].",
      en: "Edge [source, target, weight] is directed, weights are positive, nodes are numbered 0 to n - 1, and every input has at most one cheapest path from start to goal. Complete cheapest_path(n, edges, start, goal), which returns the nodes of that path in order from start to goal. If goal cannot be reached, return an empty list. If start equals goal, return [start].",
    },
    starter: `import heapq

def cheapest_path(n, edges, start, goal):
    return []`,
    solution: `import heapq

def cheapest_path(n, edges, start, goal):
    graph = [[] for _ in range(n)]
    for source, target, weight in edges:
        graph[source].append((target, weight))
    dist = [float("inf")] * n
    prev = [None] * n
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for target, weight in graph[node]:
            if d + weight < dist[target]:
                dist[target] = d + weight
                prev[target] = node
                heapq.heappush(heap, (dist[target], target))
    if dist[goal] == float("inf"):
        return []
    path = []
    node = goal
    while node is not None:
        path.append(node)
        node = prev[node]
    return path[::-1]`,
    explanation: {
      id: "Setiap kali jarak sebuah node membaik, catat node sebelumnya di `prev`. Di akhir, telusuri catatan itu mundur dari goal lalu balik hasilnya. Pakai `while node is not None`, karena `while node` berhenti terlalu cepat di node 0.",
      en: "Every time the distance of a node improves, record the node before it in `prev`. At the end, follow those records back from goal and reverse the result. Use `while node is not None`, because `while node` stops too early at node 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapest_path(4, [[0, 3, 9], [0, 1, 4], [1, 3, 2]], 0, 3)", expected: "[0, 1, 3]" },
        { call: "cheapest_path(3, [[0, 1, 1]], 0, 2)", expected: "[]" },
        { call: "cheapest_path(1, [], 0, 0)", expected: "[0]", hidden: true },
        { call: "cheapest_path(3, [[0, 1, 1], [1, 2, 1]], 2, 0)", expected: "[]", hidden: true },
        { call: "cheapest_path(5, [[4, 0, 10], [4, 2, 1], [2, 3, 1], [3, 0, 1], [0, 1, 1]], 4, 1)", expected: "[4, 2, 3, 0, 1]", hidden: true },
      ],
    },
  },
];

export const shortestPath1: LevelContent = {
  lesson: {
    level: "shortest-path-1",
    sections: [
      {
        title: { id: "Termurah, bukan tersedikit", en: "Cheapest, not fewest" },
        body: {
          id: "Di peta, jalan lurus yang macet 30 menit kalah dari dua jalan lancar yang totalnya 10 menit. Jumlah jalan bukan ukurannya, melainkan total waktunya.\n\nDi weighted graph, setiap edge punya bobot: jarak, waktu, atau biaya. Panjang jalur adalah jumlah bobotnya. BFS menemukan jalur dengan edge paling sedikit, jadi hasilnya bisa salah di sini.\n\nDijkstra mencari jarak termurah dari satu node awal ke semua node, asalkan tidak ada bobot negatif.",
          en: "On a map, a straight road jammed for 30 minutes loses to two free roads that take 10 minutes in total. The number of roads is not the measure. The total time is.\n\nIn a weighted graph every edge has a weight: distance, time, or cost. The length of a path is the sum of its weights. BFS finds the path with the fewest edges, so it can be wrong here.\n\nDijkstra finds the cheapest distance from one start node to every node, as long as no weight is negative.",
        },
      },
      {
        title: { id: "Relax dan ambil yang terdekat", en: "Relax and take the nearest" },
        body: {
          id: "Simpan `dist` untuk setiap node: 0 untuk awal, `float(\"inf\")` untuk lainnya. Simpan juga heap berisi tuple (jarak, node). `heapq.heappop` mengeluarkan tuple terkecil, dan karena jarak ada di depan, node terdekat keluar lebih dulu.\n\nLalu relax setiap edge keluarnya: kalau `d + weight` lebih kecil daripada `dist[target]`, ganti dan `heappush` pasangan barunya.\n\nMengapa jarak node yang keluar pertama kali sudah final? Jalur lain ke node itu harus lewat node yang jaraknya tidak lebih kecil, lalu menambah bobot yang tidak negatif. Jadi tidak mungkin lebih murah.",
          en: "Keep a `dist` for every node: 0 for the start, `float(\"inf\")` for the rest. Also keep a heap of (distance, node) tuples. `heapq.heappop` returns the smallest tuple, and because the distance comes first, the nearest node comes out first.\n\nThen relax each outgoing edge: if `d + weight` is smaller than `dist[target]`, replace it and `heappush` the new pair.\n\nWhy is the distance final the first time a node comes out? Any other path to that node has to pass through a node that is not closer, and then adds weights that are not negative. So it cannot be cheaper.",
        },
      },
      {
        title: { id: "Jejak satu program", en: "Tracing one program" },
        body: {
          id: "Graph-nya: 0 ke 1 berbobot 6, 0 ke 2 berbobot 1, dan 2 ke 1 berbobot 3.\n\nPop pertama mengambil node 0, sehingga `dist` menjadi 0, 6, 1. Pop kedua mengambil node 2 karena 1 paling kecil, lalu node 1 membaik menjadi 4. Pop ketiga mengambil node 1. Pop terakhir adalah entry lama `(6, 1)`, yang dilewati. Outputnya `0 4 1`.",
          en: "The graph: 0 to 1 weighs 6, 0 to 2 weighs 1, and 2 to 1 weighs 3.\n\nThe first pop takes node 0, so `dist` becomes 0, 6, 1. The second pop takes node 2 because 1 is the smallest, and node 1 improves to 4. The third pop takes node 1. The last pop is the old entry `(6, 1)`, which is skipped. The output is `0 4 1`.",
        },
        code: `import heapq

graph = [[(1, 6), (2, 1)], [], [(1, 3)]]
dist = [0, float("inf"), float("inf")]
heap = [(0, 0)]
while heap:
    d, node = heapq.heappop(heap)
    if d > dist[node]:
        continue
    for target, weight in graph[node]:
        if d + weight < dist[target]:
            dist[target] = d + weight
            heapq.heappush(heap, (dist[target], target))
print(*dist)`,
      },
      {
        title: { id: "Biaya, jalur, dan kesalahan umum", en: "Cost, paths, and common mistakes" },
        body: {
          id: "Dengan heap, waktunya `O((V + E) log V)`. Versi tanpa heap yang memindai semua node tiap ronde butuh `O(V² + E)`, lebih lambat untuk graph yang edge-nya sedikit.\n\nUntuk mendapatkan jalurnya, catat node sebelumnya setiap kali `dist` membaik, lalu telusuri mundur dari tujuan.\n\nKesalahan umum: memakai Dijkstra dengan bobot negatif, memakai BFS untuk bobot berbeda, menaruh node di depan tuple, dan lupa node yang tidak tercapai tetap `float(\"inf\")`.",
          en: "With a heap, the time is `O((V + E) log V)`. A version without a heap that scans all nodes each round takes `O(V² + E)`, which is slower for graphs with few edges.\n\nTo get the path, record the previous node every time `dist` improves, then walk back from the target.\n\nCommon mistakes: using Dijkstra with negative weights, using BFS with unequal weights, putting the node first in the tuple, and forgetting that unreachable nodes stay `float(\"inf\")`.",
        },
      },
      {
        title: { id: "Checklist sebelum menjawab", en: "Checklist before answering" },
        body: {
          id: "Pertama, cek arah edge. Kedua, pastikan tidak ada bobot negatif. Ketiga, tulis tabel `dist` dan isi heap. Keempat, di setiap langkah ambil pasangan dengan jarak terkecil, bukan yang baru saja dimasukkan. Kelima, baca hasil setelah heap kosong, karena jarak sementara masih bisa turun.",
          en: "First, check the direction of the edges. Second, make sure no weight is negative. Third, write a `dist` table and the contents of the heap. Fourth, in every step take the pair with the smallest distance, not the one pushed last. Fifth, read the results after the heap is empty, because a tentative distance can still drop.",
        },
      },
    ],
  },
  questions,
};

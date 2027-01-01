import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "python-shortest-path-1-walk-back",
    prompt: {
      id: "Edge (source, target, weight) berarah dan selalu dari nomor kecil ke nomor besar, jadi satu kali relaxation menurut urutan list sudah cukup. Tulis semua output program, satu baris per print().",
      en: "Edge (source, target, weight) is directed and always goes from a smaller to a larger number, so one pass of relaxation in list order is enough. Write everything the program prints, one line per print().",
    },
    ...varying(
      [3, 4, 2, 3, 2, 12],
      (int) => {
        const a = int(1, 3);
        const b = a + int(1, 2);
        const d = int(1, 2);
        const e = int(2, 4);
        return [a, b, d + b - a + int(1, 3), d, e, b + d + e + int(1, 4)];
      },
      ([a, b, c, d, e, f]) => ({
        explanation: {
          id: `Node 3 mula-mula dicatat lewat node 1 dengan jarak ${a + c}, lalu diganti lewat node 2 dengan ${b + d}. Node 4 mula-mula ${f} lewat edge langsung, lalu menjadi ${b + d + e}. Loop terakhir berjalan mundur mengikuti \`prev\`, jadi tujuan dicetak lebih dulu. Node 1 tidak ada di jalur, walaupun edge dari 0 ke 1 lebih murah daripada edge dari 0 ke 2.`,
          en: `Node 3 is first recorded through node 1 with distance ${a + c}, then replaced through node 2 with ${b + d}. Node 4 is first ${f} through the direct edge, then becomes ${b + d + e}. The last loop walks backward along \`prev\`, so the target is printed first. Node 1 is not on the path, although the edge from 0 to 1 is cheaper than the edge from 0 to 2.`,
        },
        task: {
          type: "output",
          code: `edges = [(0, 1, ${a}), (0, 2, ${b}), (0, 4, ${f}), (1, 3, ${c}), (2, 3, ${d}), (3, 4, ${e})]
dist = [0] + [float("inf")] * 4
prev = [None] * 5
for source, target, weight in edges:
    if dist[source] + weight < dist[target]:
        dist[target] = dist[source] + weight
        prev[target] = source

node = 4
while node is not None:
    print(node, dist[node])
    node = prev[node]`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-shortest-path-1-stop-early",
    prompt: {
      id: "Edge berarah: A -> B (3), A -> G (20), B -> C (4), B -> G (14), C -> G (5). Kita hanya perlu jarak dari A ke G. Jarak berapa yang dilaporkan oleh dua cara berhenti ini?",
      en: "Directed edges: A -> B (3), A -> G (20), B -> C (4), B -> G (14), C -> G (5). We only need the distance from A to G. What distance do these two ways of stopping report?",
    },
    choices: [
      {
        prompt: {
          id: "Berhenti saat G keluar dari heap sebagai jarak terkecil",
          en: "Stop when G comes out of the heap as the smallest distance",
        },
        options: options("20", "17", "12"),
      },
      {
        prompt: { id: "Berhenti begitu G pertama kali dimasukkan ke heap", en: "Stop as soon as G is first pushed into the heap" },
        options: options("12", "17", "20"),
      },
    ],
    explanation: {
      id: "G dimasukkan dengan 20 saat A diproses, lalu dengan 17 lewat B dan 12 lewat C. Jarak baru final saat entry G keluar dari heap, bukan saat dimasukkan. Saat itu semua node yang lebih dekat sudah diproses.",
      en: "G is pushed with 20 when A is processed, then with 17 through B and 12 through C. A distance is final when the entry of G comes out of the heap, not when it is pushed. By then every nearer node has been processed.",
    },
    task: { type: "choice", answers: [2, 2] },
  },
  {
    ...base,
    id: "python-shortest-path-1-small-infinity",
    prompt: {
      id: "Program ini memakai angka far sebagai tanda belum tercapai. Edge (source, target, weight) berarah. Tulis semua output program, satu baris per print().",
      en: "This program uses the number far to mean not reached yet. Edge (source, target, weight) is directed. Write everything the program prints, one line per print().",
    },
    ...varying(
      [50, 12, 18, 25],
      (int) => {
        const far = int(5, 9) * 10;
        const a = int(10, 20);
        const b = int(10, 20);
        return [far, a, b, far - a - b + int(1, 15)];
      },
      ([far, a, b, c]) => ({
        explanation: {
          id: `Node 1 dan 2 mendapat ${a} dan ${a + b}. Jalur ke node 3 berbobot ${a + b + c}, tetapi \`${a + b + c} < ${far}\` bernilai False, jadi jaraknya tidak pernah diganti dan dicetak -1 seperti node 4. Tanda tak hingga harus lebih besar dari jalur mana pun, misalnya \`float("inf")\`.`,
          en: `Nodes 1 and 2 get ${a} and ${a + b}. The path to node 3 weighs ${a + b + c}, but \`${a + b + c} < ${far}\` is False, so its distance is never replaced and -1 is printed, as for node 4. The mark for infinity must be larger than any path, for example \`float("inf")\`.`,
        },
        task: {
          type: "output",
          code: `far = ${far}
dist = [0, far, far, far, far]
for source, target, weight in [(0, 1, ${a}), (1, 2, ${b}), (2, 3, ${c})]:
    cost = dist[source] + weight
    if cost < dist[target]:
        dist[target] = cost
for v in range(1, 5):
    print(v, -1 if dist[v] == far else dist[v])`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-shortest-path-1-stale-entries",
    prompt: {
      id: "Program ini menjalankan Dijkstra dengan heap berisi (jarak, node). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program runs Dijkstra with a heap of (distance, node). Fill in the variables right after the given line has run.",
    },
    ...varying(
      [1, 4, 6, 5, 11],
      (int) => {
        const b = int(1, 4);
        const c = int(2, 4);
        const gap = int(1, 3);
        const e = gap + int(1, 3);
        return [b, c, b + c + gap, e, c + e + int(1, 4)];
      },
      ([b, c, a, e, d]) => ({
        explanation: {
          id: `Node 1 masuk heap dua kali, dengan ${a} lalu ${b + c}. Node 3 juga dua kali, dengan ${b + d} lalu ${b + c + e}. Entry yang lebih mahal keluar belakangan dan dilewati: jarak ${a} dan ${b + d}. Karena itu \`skipped\` menjadi 2.`,
          en: `Node 1 enters the heap twice, with ${a} and then ${b + c}. Node 3 also enters twice, with ${b + d} and then ${b + c + e}. The more expensive entry comes out later and is skipped: distances ${a} and ${b + d}. That is why \`skipped\` becomes 2.`,
        },
        task: {
          type: "trace",
          code: `import heapq

graph = [[(1, ${a}), (2, ${b})], [(3, ${e})], [(1, ${c}), (3, ${d})], []]
dist = [0] + [float("inf")] * 3
heap = [(0, 0)]
skipped = 0
while heap:
    d, node = heapq.heappop(heap)
    if d > dist[node]:
        skipped += 1
    else:
        for target, weight in graph[node]:
            if d + weight < dist[target]:
                dist[target] = d + weight
                heapq.heappush(heap, (dist[target], target))
    left = len(heap)
    print(node, left)`,
          checkpoints: [
            { line: 17, visit: 3, variables: ["d", "left", "skipped"] },
            { line: 17, visit: 4, variables: ["d", "left", "skipped"] },
            { line: 17, visit: 6, variables: ["d", "left", "skipped"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-shortest-path-1-two-starts",
    prompt: {
      id: "Lima kota berjajar, dan jalannya dua arah. Rumah sakit ada di node 0 dan node 4, jadi keduanya mulai dengan jarak 0. Heap mengeluarkan jarak terkecil, dan jika sama, node bernomor kecil. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
      en: "Five towns stand in a row, and the roads go both ways. There are hospitals at node 0 and node 4, so both start with distance 0. The heap gives back the smallest distance, and for equal distances the smaller node number. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
    },
    ...varying(
      [3, 2, 5, 1],
      (int) => {
        const right = int(1, 3);
        const left = right + int(1, 3);
        const b = int(1, 3);
        return [left, b, left + b - right + int(1, 3), right];
      },
      ([a, b, c, d]) => ({
        explanation: {
          id: `Node 0 dan 4 keluar lebih dulu karena jaraknya 0. Lalu node 3 (${d}) memberi node 2 jarak ${d + c}. Setelah itu node 1 (${a}) memperbaikinya menjadi ${a + b}. Dengan dua titik awal di heap, setiap node mendapat jarak ke rumah sakit terdekat dalam satu kali jalan.`,
          en: `Nodes 0 and 4 come out first because their distance is 0. Then node 3 (${d}) gives node 2 the distance ${d + c}. After that node 1 (${a}) improves it to ${a + b}. With two start points in the heap, every node gets the distance to its nearest hospital in a single run.`,
        },
        task: {
          type: "trace",
          code: `import heapq

graph = [[(1, ${a})], [(0, ${a}), (2, ${b})], [(1, ${b}), (3, ${c})], [(2, ${c}), (4, ${d})], [(3, ${d})]]
dist = [0, 100, 100, 100, 0]
heap = [(0, 0), (0, 4)]
while heap:
    d, node = heapq.heappop(heap)
    if d > dist[node]:
        continue
    for target, weight in graph[node]:
        if d + weight < dist[target]:
            dist[target] = d + weight
            heapq.heappush(heap, (dist[target], target))
    print(node)`,
          checkpoints: [
            { line: 14, visit: 2, variables: ["node", "dist"] },
            { line: 14, visit: 3, variables: ["node", "dist"] },
            { line: 14, visit: 4, variables: ["node", "dist"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-shortest-path-1-add-constant",
    prompt: {
      id: "Edge berarah: A -> B (6), B -> C (-4), A -> C (3). Untuk menghilangkan bobot negatif, seseorang menambah 4 ke setiap edge, lalu mencari jalur termurah dari A ke C.",
      en: "Directed edges: A -> B (6), B -> C (-4), A -> C (3). To get rid of the negative weight, someone adds 4 to every edge and then looks for the cheapest path from A to C.",
    },
    choices: [
      {
        prompt: { id: "Jalur termurah sebelum dan sesudah diubah", en: "Cheapest path before and after the change" },
        options: [
          { id: "Sebelum A, C. Sesudah A, C", en: "Before A, C. After A, C" },
          { id: "Sebelum A, B, C. Sesudah A, B, C", en: "Before A, B, C. After A, B, C" },
          { id: "Sebelum A, B, C. Sesudah A, C", en: "Before A, B, C. After A, C" },
        ],
      },
      {
        prompt: { id: "Apa sebabnya?", en: "What is the reason?" },
        options: [
          { id: "Setiap jalur bertambah 4, jadi urutannya tetap", en: "Every path grows by 4, so the order stays" },
          { id: "Jalur dengan lebih banyak edge mendapat tambahan lebih banyak", en: "A path with more edges gets the addition more times" },
          { id: "Bobot 0 tidak boleh dipakai pada jalur termurah", en: "A weight of 0 may not be used on a cheapest path" },
        ],
      },
    ],
    explanation: {
      id: "Sebelum diubah, A, B, C berbobot 6 - 4 = 2 dan A, C berbobot 3. Sesudah diubah menjadi 10 + 0 = 10 dan 7. Jalur dua edge bertambah 8, jalur satu edge hanya 4. Jadi menggeser semua bobot tidak bisa dipakai untuk menyiasati bobot negatif.",
      en: "Before the change, A, B, C weighs 6 - 4 = 2 and A, C weighs 3. After it they are 10 + 0 = 10 and 7. The path with two edges grows by 8, the one with one edge only by 4. So shifting every weight is no way around negative weights.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "python-shortest-path-1-scan-cost",
    prompt: {
      id: "work(n) menjalankan Dijkstra tanpa heap pada rantai 0 -> 1 -> ... -> n - 1. Hitung hanya pemanggilan print(): satu per node yang dilihat saat mencari yang terdekat, dan satu per edge yang di-relax. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) runs Dijkstra without a heap on the chain 0 -> 1 -> ... -> n - 1. Count only the print() calls: one per node looked at while searching for the nearest, and one per edge relaxed. How many are there for the n in the call, what is the formula, and how does it grow?",
    },
    ...varying(
      15,
      (int) => int(6, 30),
      (n) => ({
        explanation: {
          id: `Ada ${n} ronde, dan tiap ronde melihat ${n} node, jadi ${n * n} baris. Edge-nya hanya ${n - 1}. Totalnya n² + n - 1 = ${n * n + n - 1}. Edge sedikit pun tidak mengurangi biaya pencarian node terdekat. Bagian itulah yang dipercepat oleh heap.`,
          en: `There are ${n} rounds and each one looks at ${n} nodes, so ${n * n} lines. There are only ${n - 1} edges. The total is n² + n - 1 = ${n * n + n - 1}. Having few edges does not lower the cost of finding the nearest node. That is the part a heap speeds up.`,
        },
        task: {
          type: "complexity",
          code: `def work(n):
    dist = [0] + [float("inf")] * (n - 1)
    done = [False] * n
    for _ in range(n):
        node = -1
        for v in range(n):
            print("look", v)
            if not done[v] and (node == -1 or dist[v] < dist[node]):
                node = v
        done[node] = True
        if node + 1 < n:
            print("relax", node)
            dist[node + 1] = dist[node] + 1`,
          call: "work(n)",
          n,
          formula: "n*n+n-1",
          growth: "quadratic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-shortest-path-1-grid",
    prompt: {
      id: "grid berisi biaya masuk setiap kotak, bulat dari 0 sampai 100, dengan 1 sampai 8 baris dan 1 sampai 8 kolom. Kamu mulai di kiri atas dan mau ke kanan bawah. Kamu boleh bergerak ke atas, bawah, kiri, atau kanan. Tulis cheapest_route(grid) yang mengembalikan total biaya termurah dari semua kotak yang dilewati, termasuk kotak awal dan akhir.",
      en: "grid holds the cost to enter every cell, whole numbers from 0 to 100, with 1 to 8 rows and 1 to 8 columns. You start at the top left and want to reach the bottom right. You may move up, down, left or right. Write cheapest_route(grid), which returns the cheapest total cost of all cells on the way, including the first and the last one.",
    },
    starter: `import heapq

def cheapest_route(grid):
    pass`,
    solution: `import heapq

def cheapest_route(grid):
    rows, cols = len(grid), len(grid[0])
    dist = {(0, 0): grid[0][0]}
    heap = [(grid[0][0], 0, 0)]
    while heap:
        d, r, c = heapq.heappop(heap)
        if d > dist[(r, c)]:
            continue
        for i, j in [(r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)]:
            if 0 <= i < rows and 0 <= j < cols:
                total = d + grid[i][j]
                if (i, j) not in dist or total < dist[(i, j)]:
                    dist[(i, j)] = total
                    heapq.heappush(heap, (total, i, j))
    return dist[(rows - 1, cols - 1)]`,
    explanation: {
      id: "Setiap kotak adalah node, dan edge ke kotak tetangga berbobot biaya masuk kotak itu. Bobotnya tidak negatif, jadi Dijkstra berlaku. Jarak awal adalah biaya kotak pertama, bukan 0. Jalur termurah bisa berbelok ke kiri atau naik, jadi mengisi tabel hanya dari atas dan kiri tidak cukup.",
      en: "Every cell is a node, and the edge into a neighbor cell weighs the cost of entering it. No weight is negative, so Dijkstra applies. The start distance is the cost of the first cell, not 0. The cheapest path may turn left or go up, so filling a table only from above and from the left is not enough.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapest_route([[1, 4, 1], [2, 7, 1], [6, 3, 1]])", expected: "8" },
        { call: "cheapest_route([[2, 2, 2], [99, 99, 2], [2, 2, 2], [2, 99, 99], [2, 2, 2]])", expected: "22" },
        { call: "cheapest_route([[6]])", expected: "6", hidden: true },
        { call: "cheapest_route([[3, 99, 3, 3, 3], [3, 99, 3, 99, 3], [3, 3, 3, 99, 3]])", expected: "33", hidden: true },
        { call: "cheapest_route([[0, 0, 0], [0, 0, 0]])", expected: "0", hidden: true },
        { call: "cheapest_route([[2], [3], [4]])", expected: "9", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-shortest-path-1-signal-bug",
    prompt: {
      id: "Sinyal dikirim dari start. Edge [source, target, weight] berarah, weight adalah lama kirim, bulat dari 0 sampai 1000, dan node bernomor 0 sampai n - 1, dengan 1 ≤ n ≤ 20. Ada paling banyak 100 edge. signal_time(n, edges, start) harus mengembalikan waktu paling awal saat semua node sudah menerima sinyal lewat jalur tercepat masing-masing, atau -1 jika ada node yang tidak pernah menerimanya. Kode ini salah. Cari dan perbaiki.",
      en: "A signal is sent from start. Edge [source, target, weight] is directed, weight is the travel time, a whole number from 0 to 1000, and nodes are numbered 0 to n - 1, with 1 ≤ n ≤ 20. There are at most 100 edges. signal_time(n, edges, start) must return the earliest time at which every node has received the signal along its fastest path, or -1 if some node never gets it. This code is wrong. Find and fix the bug.",
    },
    starter: `def signal_time(n, edges, start):
    dist = [float("inf")] * n
    dist[start] = 0
    queue = [start]
    while queue:
        node = queue.pop(0)
        for source, target, weight in edges:
            if source == node and dist[target] == float("inf"):
                dist[target] = dist[node] + weight
                queue.append(target)
    slowest = max(dist)
    return -1 if slowest == float("inf") else slowest`,
    solution: `import heapq

def signal_time(n, edges, start):
    dist = [float("inf")] * n
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for source, target, weight in edges:
            if source == node and d + weight < dist[target]:
                dist[target] = d + weight
                heapq.heappush(heap, (dist[target], target))
    slowest = max(dist)
    return -1 if slowest == float("inf") else slowest`,
    explanation: {
      id: "Kode awal seperti BFS: jarak sebuah node dikunci saat pertama ditemukan, padahal jalur dengan edge lebih banyak bisa lebih cepat. Pakai Dijkstra, yaitu ganti jarak setiap kali ada yang lebih murah dan proses node terdekat lebih dulu. Jawabannya adalah jarak terbesar di antara semua node.",
      en: "The starting code behaves like BFS: the distance of a node is fixed when it is first found, although a path with more edges can be faster. Use Dijkstra: replace a distance whenever a cheaper one appears and process the nearest node first. The answer is the largest distance over all nodes.",
    },
    task: {
      type: "code",
      tests: [
        { call: "signal_time(4, [[0, 1, 12], [0, 2, 2], [2, 1, 3], [1, 3, 2]], 0)", expected: "7" },
        { call: "signal_time(3, [[0, 1, 4]], 0)", expected: "-1" },
        { call: "signal_time(1, [], 0)", expected: "0", hidden: true },
        { call: "signal_time(3, [[2, 0, 3], [2, 1, 8]], 2)", expected: "8", hidden: true },
        { call: "signal_time(3, [[0, 1, 0], [1, 2, 0], [0, 2, 7]], 0)", expected: "0", hidden: true },
        { call: "signal_time(4, [[0, 3, 2], [0, 1, 9], [3, 1, 3], [1, 2, 1]], 0)", expected: "6", hidden: true },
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

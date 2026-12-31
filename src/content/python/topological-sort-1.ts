import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "topological-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

const questions: Question[] = [
  {
    ...base,
    id: "python-topological-sort-1-valid-order",
    prompt: {
      id: "Edge berarah x -> y berarti x harus selesai sebelum y. Edge-nya: P -> R, Q -> R, R -> S, Q -> T. Urutan mana yang valid?",
      en: "A directed edge x -> y means x must be finished before y. The edges are: P -> R, Q -> R, R -> S, Q -> T. Which order is valid?",
    },
    choices: [
      {
        prompt: { id: "Urutan", en: "Order" },
        options: options("P, R, Q, S, T", "Q, T, P, R, S", "P, Q, S, R, T", "T, P, Q, R, S"),
      },
    ],
    explanation: {
      id: "Pada Q, T, P, R, S setiap edge mengarah dari node yang lebih awal ke node yang lebih akhir. Pilihan lain melanggar Q -> R, R -> S, atau Q -> T. Urutan valid tidak harus dimulai dari P.",
      en: "In Q, T, P, R, S every edge points from an earlier node to a later one. The other options break Q -> R, R -> S or Q -> T. A valid order does not have to start with P.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-topological-sort-1-indegree",
    prompt: {
      id: "Edge (x, y) berarah dari x ke y. Indegree sebuah node adalah jumlah edge yang masuk ke node itu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Edge (x, y) points from x to y. The indegree of a node is the number of edges coming into it. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Hanya node tujuan yang indegree-nya naik. Setelah tiga edge, indegree menjadi [0, 2, 0, 1], lalu edge (2, 3) menaikkan node 3 menjadi 2. Kesalahan umum adalah menaikkan node asal.",
      en: "Only the target node gains indegree. After three edges indegree is [0, 2, 0, 1], then edge (2, 3) raises node 3 to 2. A common mistake is to raise the source node.",
    },
    task: {
      type: "trace",
      code: `edges = [(0, 1), (2, 1), (1, 3), (2, 3)]
indegree = [0] * 4
for source, to in edges:
    indegree[to] += 1`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["to", "indegree"] },
        { line: 4, visit: 3, variables: ["to", "indegree"] },
        { line: 4, visit: 4, variables: ["to", "indegree"] },
      ],
    },
  },
  {
    ...base,
    id: "python-topological-sort-1-check",
    prompt: {
      id: "Ada n node bernomor 0 sampai n - 1. Edge [x, y] berarti x harus muncul sebelum y. order berisi setiap node tepat satu kali. Lengkapi is_valid(n, edges, order) agar mengembalikan True jika order memenuhi semua edge, selain itu False. Tanpa edge, urutan apa pun valid.",
      en: "There are n nodes numbered 0 to n - 1. Edge [x, y] means x must appear before y. order holds every node exactly once. Complete is_valid(n, edges, order) so it returns True when order satisfies every edge, and False otherwise. With no edges, any order is valid.",
    },
    starter: `def is_valid(n, edges, order):
    return True`,
    solution: `def is_valid(n, edges, order):
    position = [0] * n
    for i, node in enumerate(order):
        position[node] = i
    for source, to in edges:
        if position[source] > position[to]:
            return False
    return True`,
    explanation: {
      id: "Simpan posisi setiap node di order, lalu periksa setiap edge: posisi asal harus lebih kecil daripada posisi tujuan. Membandingkan nomor node saja salah, karena yang penting posisinya di order.",
      en: "Store the position of every node in order, then check each edge: the source position must be smaller than the target position. Comparing the node numbers is wrong, because what matters is their position in order.",
    },
    task: {
      type: "code",
      tests: [
        { call: "is_valid(3, [[0, 1], [1, 2]], [0, 1, 2])", expected: "True" },
        { call: "is_valid(3, [[0, 1], [1, 2]], [1, 0, 2])", expected: "False" },
        { call: "is_valid(0, [], [])", expected: "True", hidden: true },
        { call: "is_valid(3, [[2, 0]], [2, 1, 0])", expected: "True", hidden: true },
        { call: "is_valid(4, [[0, 1], [3, 2]], [0, 1, 2, 3])", expected: "False", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-topological-sort-1-kahn",
    prompt: {
      id: "Program ini menjalankan algoritma Kahn. Queue diproses dari depan. Tulis semua output program, satu baris per print().",
      en: "This program runs Kahn's algorithm. The queue is processed from the front. Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Awalnya hanya node 2 dan 0 yang indegree-nya 0, dan 2 masuk lebih dulu. Node 2 membuka node 4, yang masuk di belakang 0. Jadi urutannya 2, 0, 4, 1, 3, dan 4 tidak langsung setelah 2.",
      en: "At first only nodes 2 and 0 have indegree 0, and 2 goes in first. Node 2 frees node 4, which joins the queue behind 0. So the order is 2, 0, 4, 1, 3, and 4 does not come right after 2.",
    },
    task: {
      type: "output",
      code: `from collections import deque

following = [[1], [3], [4], [], [1, 3]]
indegree = [0, 2, 0, 2, 1]
queue = deque([2, 0])
while queue:
    node = queue.popleft()
    print(node)
    for to in following[node]:
        indegree[to] -= 1
        if indegree[to] == 0:
            queue.append(to)`,
    },
  },
  {
    ...base,
    id: "python-topological-sort-1-cycle",
    prompt: {
      id: "Algoritma Kahn dijalankan pada edge berarah 3 -> 0, 0 -> 1, 1 -> 0, 3 -> 2. Node mana saja yang masuk ke hasil, dan apa artinya?",
      en: "Kahn's algorithm runs on the directed edges 3 -> 0, 0 -> 1, 1 -> 0, 3 -> 2. Which nodes end up in the result, and what does that mean?",
    },
    choices: [
      { prompt: { id: "Hasil", en: "Result" }, options: options("3, 2", "3, 2, 0, 1", "3, 0, 1, 2") },
      {
        prompt: { id: "Artinya", en: "Meaning" },
        options: [
          { id: "Graph punya cycle, jadi tidak ada urutan valid", en: "The graph has a cycle, so no valid order exists" },
          { id: "Node yang hilang tidak punya edge", en: "The missing nodes have no edges" },
          { id: "Urutan valid, sisanya boleh di mana saja", en: "The order is valid and the rest can go anywhere" },
        ],
      },
    ],
    explanation: {
      id: "Node 0 dan 1 saling menunggu, jadi indegree keduanya tidak pernah menjadi 0. Hasil yang lebih pendek daripada jumlah node menandakan ada cycle.",
      en: "Nodes 0 and 1 wait for each other, so their indegree never drops to 0. A result shorter than the number of nodes signals a cycle.",
    },
    task: { type: "choice", answers: [0, 0] },
  },
  {
    ...base,
    id: "python-topological-sort-1-smallest",
    prompt: {
      id: "Ada n node bernomor 0 sampai n - 1, dengan n paling banyak 50. Edge [x, y] berarti x sebelum y, dan edge yang sama boleh muncul lebih dari sekali. Lengkapi topo_order(n, edges): di setiap langkah, ambil node bernomor terkecil yang semua syaratnya sudah diambil. Kembalikan urutannya, atau list kosong jika ada cycle. Untuk n = 0, kembalikan list kosong.",
      en: "There are n nodes numbered 0 to n - 1, with n at most 50. Edge [x, y] means x before y, and the same edge may appear more than once. Complete topo_order(n, edges): at each step, take the smallest numbered node whose prerequisites have all been taken. Return the order, or an empty list if there is a cycle. For n = 0, return an empty list.",
    },
    starter: `def topo_order(n, edges):
    return []`,
    solution: `def topo_order(n, edges):
    indegree = [0] * n
    for source, to in edges:
        indegree[to] += 1
    order = []
    while len(order) < n:
        pick = 0
        while pick < n and indegree[pick] != 0:
            pick += 1
        if pick == n:
            return []
        indegree[pick] = -1
        order.append(pick)
        for source, to in edges:
            if source == pick:
                indegree[to] -= 1
    return order`,
    explanation: {
      id: "Ini algoritma Kahn, tetapi node yang dipilih selalu yang terkecil di antara node dengan indegree 0. Tandai node yang sudah diambil agar tidak terpilih lagi. Jika belum semua node diambil dan tidak ada yang bebas, ada cycle.",
      en: "This is Kahn's algorithm, but the chosen node is always the smallest one with indegree 0. Mark taken nodes so they are not chosen again. If nodes remain and none is free, there is a cycle.",
    },
    task: {
      type: "code",
      tests: [
        { call: "topo_order(4, [[3, 1], [1, 0]])", expected: "[2, 3, 1, 0]" },
        { call: "topo_order(3, [[2, 0]])", expected: "[1, 2, 0]" },
        { call: "topo_order(3, [])", expected: "[0, 1, 2]", hidden: true },
        { call: "topo_order(0, [])", expected: "[]", hidden: true },
        { call: "topo_order(3, [[0, 1], [1, 2], [2, 1]])", expected: "[]", hidden: true },
        { call: "topo_order(3, [[1, 0], [1, 0], [0, 2]])", expected: "[1, 0, 2]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-topological-sort-1-start-nodes",
    prompt: { id: "Edge [x, y] berarah dari x ke y, dan node-nya 0 sampai 4. Tulis semua output program, satu baris per print().", en: "Edge [x, y] points from x to y, and the nodes are 0 to 4. Write everything the program prints, one line per print()." },
    ...varying(
      [3, 1, 4, 0],
      (int) => {
        const nodes = Array.from({ length: 5 }, (_, i) => i);
        return Array.from({ length: 4 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c, d]) => ({
        explanation: {
          id: `Hanya node tujuan yang indegree-nya naik: ${b} menjadi 1 dan ${c} menjadi 2. Tiga node lain bernilai 0, termasuk node yang tidak muncul di edge mana pun. Semuanya harus masuk queue awal, dicetak dari nomor terkecil.`,
          en: `Only targets gain indegree: ${b} gets 1 and ${c} gets 2. The other three nodes stay at 0, including the one that appears in no edge. All of them belong in the starting queue, printed from the smallest number.`,
        },
        task: {
          type: "output",
          code: `edges = [(${a}, ${b}), (${b}, ${c}), (${d}, ${c})]
indegree = [0] * 5
for source, to in edges:
    indegree[to] += 1
print(indegree)
for node in range(5):
    if indegree[node] == 0:
        print("start", node)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-topological-sort-1-freed-after",
    prompt: { id: "Program ini menjalankan algoritma Kahn dan mencetak node yang menjadi bebas beserta node yang sedang diproses. Tulis semua output program, satu baris per print().", en: "This program runs Kahn's algorithm and prints each node that becomes free, together with the node being processed. Write everything the program prints, one line per print()." },
    ...varying(
      [2, 0, 4, 1, 3],
      (int) => {
        const nodes = Array.from({ length: 5 }, (_, i) => i);
        return Array.from({ length: 5 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c, d, e]) => ({
        explanation: {
          id: `Node baru bebas setelah syarat terakhirnya diproses. ${c} hanya menunggu ${a}. ${d} menunggu ${a} dan ${b}, jadi bebas saat ${b}. ${e} menunggu ${c} dan ${d}: saat ${c} diproses ia masih kurang satu, dan baru bebas saat ${d}.`,
          en: `A node becomes free only after its last prerequisite is processed. ${c} waits only for ${a}. ${d} waits for ${a} and ${b}, so it is freed at ${b}. ${e} waits for ${c} and ${d}: after ${c} it still misses one, and it is freed only at ${d}.`,
        },
        task: {
          type: "output",
          code: `edges = [(${a}, ${c}), (${a}, ${d}), (${b}, ${d}), (${c}, ${e}), (${d}, ${e})]
following = [[] for _ in range(5)]
indegree = [0] * 5
for source, to in edges:
    following[source].append(to)
    indegree[to] += 1
queue = [${a}, ${b}]
head = 0
while head < len(queue):
    for to in following[queue[head]]:
        indegree[to] -= 1
        if indegree[to] == 0:
            print(to, "after", queue[head])
            queue.append(to)
    head += 1`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-topological-sort-1-dfs-order",
    prompt: { id: "Selain Kahn, topological sort bisa dibuat dengan DFS: catat node setelah semua tetangganya selesai, lalu balik catatan itu. Tulis semua output program, satu baris per print().", en: "Besides Kahn, a topological sort can be built with DFS: record a node after all its neighbors are done, then reverse that record. Write everything the program prints, one line per print()." },
    explanation: { id: "Sebuah node baru dicatat setelah semua yang harus datang sesudahnya sudah dicatat. Karena itu catatan pertama adalah urutan terbalik, dan baris kedua output adalah urutan yang valid. DFS yang dimulai belakangan berakhir di ujung catatan, sehingga pindah ke depan setelah dibalik.", en: "A node is recorded only after everything that must follow it has been recorded. So the first record is backwards, and the second output line is a valid order. A DFS started later ends at the tail of the record, so it moves to the front after reversing." },
    task: {
      type: "output",
      code: `following = [[1, 3], [2], [], [2], [0]]
seen = set()
finished = []

def visit(u):
    seen.add(u)
    for v in following[u]:
        if v not in seen:
            visit(v)
    finished.append(u)

for u in range(len(following)):
    if u not in seen:
        visit(u)
print(finished)
finished.reverse()
print(finished)`,
    },
  },
  {
    ...base,
    id: "python-topological-sort-1-queue-trace",
    prompt: { id: "Program ini menjalankan algoritma Kahn. indegree awal sudah sesuai dengan graph. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].", en: "This program runs Kahn's algorithm. The starting indegree already matches the graph. Fill in the variables right after the given line has run. Write a list like [1, 2]." },
    explanation: { id: "Memproses sebuah node hanya mengurangi indegree tetangganya. Tetangga masuk ke belakang queue tepat saat nilainya menjadi 0, sesuai urutan daftar tetangga. Node yang sudah diproses tetap ada di queue, sehingga queue pada akhirnya menjadi hasil urutan.", en: "Processing a node only lowers the indegree of its neighbors. A neighbor joins the back of the queue exactly when its value reaches 0, in neighbor list order. Processed nodes stay in the queue, so in the end the queue is the resulting order." },
    task: {
      type: "trace",
      code: `following = [[], [3, 0], [0, 4], [4], []]
indegree = [2, 0, 0, 1, 2]
queue = [1, 2]
head = 0
while head < len(queue):
    node = queue[head]
    for to in following[node]:
        indegree[to] -= 1
        if indegree[to] == 0:
            queue.append(to)
    head += 1
    print(node)`,
      checkpoints: [
        { line: 12, visit: 1, variables: ["node", "indegree", "queue"] },
        { line: 12, visit: 2, variables: ["node", "indegree", "queue"] },
        { line: 12, visit: 3, variables: ["node", "indegree", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "python-topological-sort-1-prerequisite-pairs",
    prompt: { id: "Di sini setiap pasangan ditulis [course, needed]: needed harus selesai sebelum course. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].", en: "Here every pair is written [course, needed]: needed must be finished before course. Fill in the variables right after the given line has run. Write a list like [1, 2]." },
    ...varying(
      [2, 0, 3],
      (int) => {
        const nodes = Array.from({ length: 4 }, (_, i) => i);
        return Array.from({ length: 3 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Edge berjalan dari needed ke course, kebalikan dari urutan penulisan pasangan. Jadi ${a} menunjuk ${b} lalu ${c}, dan ${b} menunjuk ${c}. Indegree naik pada course: ${b} menjadi 1 dan ${c} menjadi 2, sedangkan ${a} tetap 0 dan bisa diambil pertama.`,
          en: `The edge goes from needed to course, the reverse of how the pair is written. So ${a} points to ${b} and then ${c}, and ${b} points to ${c}. Indegree grows on course: ${b} gets 1 and ${c} gets 2, while ${a} stays at 0 and can be taken first.`,
        },
        task: {
          type: "trace",
          code: `pairs = [(${b}, ${a}), (${c}, ${a}), (${c}, ${b})]
following = [[], [], [], []]
indegree = [0, 0, 0, 0]
for course, needed in pairs:
    following[needed].append(course)
    indegree[course] += 1
print(following, indegree)`,
          checkpoints: [
        { line: 6, visit: 1, variables: ["following", "indegree"] },
        { line: 6, visit: 2, variables: ["following", "indegree"] },
        { line: 6, visit: 3, variables: ["following", "indegree"] },
      ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-topological-sort-1-count-orders",
    prompt: { id: "Edge x -> y berarti x sebelum y. Node-nya A, B, C, D dengan edge A -> C, B -> C, C -> D.", en: "An edge x -> y means x before y. The nodes are A, B, C, D with the edges A -> C, B -> C, C -> D." },
    choices: [
      {
        prompt: { id: "Banyak urutan yang valid", en: "Number of valid orders" },
        options: [
          { id: "2", en: "2" },
          { id: "1", en: "1" },
          { id: "6", en: "6" },
        ],
      },
      {
        prompt: { id: "Banyak urutan valid setelah ditambah node E tanpa edge", en: "Number of valid orders after adding a node E with no edges" },
        options: [
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "10", en: "10" },
        ],
      },
    ],
    explanation: { id: "C dan D selalu di akhir, hanya A dan B yang bisa bertukar. Node E tidak punya syarat, jadi di setiap urutan lama ia bisa disisipkan di 5 posisi: 2 kali 5 = 10.", en: "C and D are always at the end, only A and B can swap. Node E has no rules, so it can be inserted at 5 positions in every old order: 2 times 5 = 10." },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "python-topological-sort-1-closing-edge",
    prompt: { id: "Edge x -> y berarti x sebelum y. Node 0 sampai 4 punya edge 4 -> 1, 1 -> 0, 4 -> 2, 2 -> 3.", en: "An edge x -> y means x before y. Nodes 0 to 4 have the edges 4 -> 1, 1 -> 0, 4 -> 2, 2 -> 3." },
    choices: [
      {
        prompt: { id: "Edge tambahan mana yang membuat tidak ada urutan valid?", en: "Which extra edge leaves no valid order?" },
        options: [
          { id: "0 -> 4", en: "0 -> 4" },
          { id: "3 -> 0", en: "3 -> 0" },
          { id: "1 -> 2", en: "1 -> 2" },
        ],
      },
      {
        prompt: { id: "Pada graph asli, pasangan mana yang urutannya bebas?", en: "In the original graph, which pair may appear in either order?" },
        options: [
          { id: "4 dan 3", en: "4 and 3" },
          { id: "0 dan 2", en: "0 and 2" },
          { id: "1 dan 0", en: "1 and 0" },
        ],
      },
    ],
    explanation: { id: "Cycle muncul jika edge baru x -> y ditambahkan padahal sudah ada jalur dari y ke x. Edge 0 -> 4 menutup jalur 4, 1, 0. Node 0 dan 2 tidak punya jalur dari yang satu ke yang lain, jadi keduanya boleh di urutan mana pun.", en: "A cycle appears when a new edge x -> y is added while there is already a path from y to x. The edge 0 -> 4 closes the path 4, 1, 0. Nodes 0 and 2 have no path from one to the other, so either may come first." },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "python-topological-sort-1-fix-can-order",
    prompt: { id: "can_order(n, edges) harus mengembalikan True jika ada urutan valid untuk node 0 sampai n - 1, dengan n paling banyak 100. Edge [x, y] berarti x sebelum y. Untuk n = 0 hasilnya True. Kode ini salah, perbaiki.", en: "can_order(n, edges) should return True when a valid order exists for the nodes 0 to n - 1, with n at most 100. Edge [x, y] means x before y. For n = 0 the result is True. This code is wrong, fix it." },
    starter: `def can_order(n, edges):
    following = [[] for _ in range(n)]
    indegree = [0] * n
    for source, to in edges:
        following[source].append(to)
        indegree[to] += 1
    queue = [i for i in range(n) if indegree[i] == 0]
    head = 0
    while head < len(queue):
        for to in following[queue[head]]:
            indegree[to] -= 1
            if indegree[to] == 0:
                queue.append(to)
        head += 1
    return len(queue) > 0`,
    solution: `def can_order(n, edges):
    following = [[] for _ in range(n)]
    indegree = [0] * n
    for source, to in edges:
        following[source].append(to)
        indegree[to] += 1
    queue = [i for i in range(n) if indegree[i] == 0]
    head = 0
    while head < len(queue):
        for to in following[queue[head]]:
            indegree[to] -= 1
            if indegree[to] == 0:
                queue.append(to)
        head += 1
    return len(queue) == n`,
    explanation: { id: "Queue yang tidak kosong hanya berarti ada node tanpa syarat. Urutan lengkap ada hanya jika semua n node pernah masuk queue. Node di dalam cycle, dan node yang menunggunya, tidak pernah masuk.", en: "A queue that is not empty only means some node had no prerequisite. A full order exists only when all n nodes entered the queue. Nodes in a cycle, and nodes waiting for them, never enter." },
    task: {
      type: "code",
      tests: [
        { call: "can_order(3, [[0, 1], [1, 2]])", expected: "True" },
        { call: "can_order(3, [[0, 1], [1, 2], [2, 1]])", expected: "False" },
        { call: "can_order(0, [])", expected: "True", hidden: true },
        { call: "can_order(2, [[0, 1], [1, 0]])", expected: "False", hidden: true },
        { call: "can_order(4, [[1, 2], [2, 3], [3, 1]])", expected: "False", hidden: true },
        { call: "can_order(4, [[3, 0], [2, 0]])", expected: "True", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-topological-sort-1-rounds",
    prompt: { id: "Ada n tugas bernomor 0 sampai n - 1, dengan n paling banyak 50. Edge [x, y] berarti x harus selesai di ronde yang lebih awal daripada y, dan edge yang sama boleh muncul lebih dari sekali. Dalam satu ronde kamu boleh mengerjakan sebanyak apa pun tugas yang syaratnya sudah selesai. Tulis min_rounds(n, edges) yang mengembalikan jumlah ronde paling sedikit, atau -1 jika ada cycle. Untuk n = 0 hasilnya 0.", en: "There are n tasks numbered 0 to n - 1, with n at most 50. Edge [x, y] means x must be finished in an earlier round than y, and the same edge may appear more than once. In one round you may do any number of tasks whose prerequisites are done. Write min_rounds(n, edges), which returns the fewest rounds, or -1 when there is a cycle. For n = 0 the result is 0." },
    starter: `def min_rounds(n, edges):
    pass`,
    solution: `def min_rounds(n, edges):
    indegree = [0] * n
    for source, to in edges:
        indegree[to] += 1
    level = [i for i in range(n) if indegree[i] == 0]
    rounds = 0
    done = 0
    while level:
        rounds += 1
        done += len(level)
        following = []
        for node in level:
            for source, to in edges:
                if source == node:
                    indegree[to] -= 1
                    if indegree[to] == 0:
                        following.append(to)
        level = following
    return rounds if done == n else -1`,
    explanation: { id: "Jalankan Kahn per level: semua node yang bebas sekarang membentuk satu ronde, dan node yang baru bebas menunggu ronde berikutnya. Jumlah ronde sama dengan panjang rantai syarat terpanjang, bukan jumlah edge. Jika ada node yang tidak pernah selesai, ada cycle.", en: "Run Kahn level by level: every node free now forms one round, and newly freed nodes wait for the next one. The number of rounds equals the longest chain of prerequisites, not the number of edges. When some node is never done, there is a cycle." },
    task: {
      type: "code",
      tests: [
        { call: "min_rounds(4, [[0, 2], [1, 2], [2, 3]])", expected: "3" },
        { call: "min_rounds(3, [])", expected: "1" },
        { call: "min_rounds(0, [])", expected: "0", hidden: true },
        { call: "min_rounds(3, [[0, 1], [1, 2], [2, 0]])", expected: "-1", hidden: true },
        { call: "min_rounds(4, [[0, 1], [0, 2], [1, 3], [2, 3], [0, 3]])", expected: "3", hidden: true },
        { call: "min_rounds(5, [[4, 3], [3, 2], [2, 1], [1, 0]])", expected: "5", hidden: true },
        { call: "min_rounds(3, [[0, 1], [0, 1], [1, 2]])", expected: "3", hidden: true },
      ],
    },
  },
];

export const topologicalSort1: LevelContent = {
  lesson: {
    level: "topological-sort-1",
    sections: [
      {
        title: { id: "Urutan yang menghormati syarat", en: "An order that respects prerequisites" },
        body: {
          id: "Saat berpakaian, kaus kaki harus dipakai sebelum sepatu, dan kemeja sebelum jaket. Kamu bebas memilih urutan lain asalkan syarat itu dipenuhi.\n\nTopological sort melakukan hal yang sama pada graph berarah. Edge `x -> y` berarti x harus muncul sebelum y. Hasilnya adalah daftar semua node yang menghormati setiap edge.\n\nSering ada lebih dari satu urutan yang valid. Tetapi kalau ada cycle, misalnya A menunggu B dan B menunggu A, tidak ada urutan sama sekali. Karena itu topological sort hanya berlaku untuk graph berarah tanpa cycle, disebut DAG.",
          en: "When you get dressed, socks go on before shoes, and the shirt before the jacket. You are free to choose any other order as long as those rules hold.\n\nTopological sort does the same on a directed graph. An edge `x -> y` means x must appear before y. The result is a list of all nodes that respects every edge.\n\nOften more than one order is valid. But with a cycle, say A waits for B and B waits for A, there is no order at all. That is why topological sort only works on directed graphs without cycles, called DAGs.",
        },
      },
      {
        title: { id: "Algoritma Kahn", en: "Kahn's algorithm" },
        body: {
          id: "Indegree adalah jumlah edge yang masuk ke sebuah node, atau jumlah syarat yang belum dipenuhi. Node dengan indegree 0 boleh langsung diambil.\n\nMasukkan semua node seperti itu ke queue. Ambil satu dari depan, masukkan ke hasil, lalu kurangi indegree setiap tetangganya. Tetangga yang menjadi 0 masuk ke queue.\n\nDi program ini edge-nya 0 ke 2, 1 ke 2, dan 2 ke 3. Awalnya queue berisi 0 dan 1. Setelah 0 diproses, indegree node 2 tinggal 1. Setelah 1 diproses, menjadi 0 sehingga 2 masuk queue, lalu 3. Outputnya `[0, 1, 2, 3]`.",
          en: "The indegree is the number of edges coming into a node, or how many prerequisites are still unmet. A node with indegree 0 can be taken right away.\n\nPut all such nodes in a queue. Take one from the front, add it to the result, then lower the indegree of each neighbor. A neighbor that drops to 0 joins the queue.\n\nIn this program the edges are 0 to 2, 1 to 2, and 2 to 3. At first the queue holds 0 and 1. After 0 is processed, node 2 has indegree 1 left. After 1 is processed it becomes 0, so 2 joins the queue, then 3. The output is `[0, 1, 2, 3]`.",
        },
        code: `from collections import deque

following = [[2], [2], [3], []]
indegree = [0, 0, 2, 1]
queue = deque([0, 1])
order = []
while queue:
    node = queue.popleft()
    order.append(node)
    for to in following[node]:
        indegree[to] -= 1
        if indegree[to] == 0:
            queue.append(to)
print(order)`,
      },
      {
        title: { id: "Cycle dan biaya", en: "Cycles and cost" },
        body: {
          id: "Kalau ada cycle, node di dalamnya saling menunggu. Indegree-nya tidak pernah menjadi 0, jadi mereka tidak masuk queue. Cukup bandingkan `len(order)` dengan jumlah node. Kalau lebih pendek, ada cycle.\n\nDengan V node dan E edge, setiap node masuk queue sekali dan setiap edge diperiksa sekali. Waktunya `O(V + E)`. Memori tambahannya `O(V)` untuk indegree, queue, dan hasil, di luar daftar tetangga.\n\nQueue memakai `deque` dengan `popleft`, karena `pop(0)` pada list menggeser semua elemen.",
          en: "With a cycle, the nodes in it wait for each other. Their indegree never reaches 0, so they never join the queue. Just compare `len(order)` with the number of nodes. If it is shorter, there is a cycle.\n\nWith V nodes and E edges, every node enters the queue once and every edge is checked once. The time is `O(V + E)`. The extra memory is `O(V)` for the indegrees, queue and result, not counting the neighbor lists.\n\nThe queue is a `deque` with `popleft`, because `pop(0)` on a list shifts every element.",
        },
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: "Kesalahan umum: membalik arah edge, menaikkan indegree node asal, lupa memasukkan semua node awal, dan menganggap hanya ada satu jawaban.\n\nChecklist: tentukan arti arah edge, hitung indegree, isi queue dengan yang bernilai 0, proses sampai habis, lalu periksa panjang hasil.",
          en: "Common mistakes: reversing the edge direction, raising the indegree of the source, forgetting some starting nodes, and assuming there is only one answer.\n\nChecklist: decide what the edge direction means, count indegrees, fill the queue with the zeros, process until it is empty, then check the length of the result.",
        },
      },
      {
        title: { id: "Coba sendiri", en: "Try it yourself" },
        body: {
          id: "Coba dengan edge `A -> C`, `B -> C`, dan `C -> D`. Indegree-nya: A 0, B 0, C 2, dan D 1. Queue awal berisi A dan B. Setelah A diambil, C masih menunggu B. Setelah B diambil, C bebas, lalu D. Urutan B, A, C, D juga valid, karena A dan B tidak saling bergantung.",
          en: "Try it with the edges `A -> C`, `B -> C` and `C -> D`. The indegrees are: A 0, B 0, C 2 and D 1. The queue starts with A and B. After A is taken, C still waits for B. After B is taken, C is free, then D. The order B, A, C, D is valid too, because A and B do not depend on each other.",
        },
      },
    ],
  },
  questions,
};

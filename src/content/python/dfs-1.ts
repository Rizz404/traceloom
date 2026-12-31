import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "dfs-1" };

const questions: Question[] = [
  {
    ...base,
    id: "python-dfs-1-enter-leave",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "visit masuk ke neighbor pertama sampai habis sebelum mencoba neighbor berikutnya. Jadi 0, 2, 3 dimasuki, lalu 3 dan 2 selesai, baru 1. Saat di 1, vertex 3 sudah ada di seen.",
      en: "visit goes all the way into the first neighbor before trying the next one. So 0, 2 and 3 are entered, then 3 and 2 finish, and only then comes 1. At 1, vertex 3 is already in seen.",
    },
    task: {
      type: "output",
      code: `graph = [[2, 1], [3], [3], []]
seen = set()

def visit(u):
    seen.add(u)
    print("in", u)
    for v in graph[u]:
        if v not in seen:
            visit(v)
    print("out", u)

visit(0)`,
    },
  },
  {
    ...base,
    id: "python-dfs-1-vs-bfs",
    prompt: {
      id: "Kedua pencarian mulai dari 0 dan memeriksa neighbor sesuai urutan list. DFS di sini versi rekursif, yang mencatat vertex saat pertama dimasuki.",
      en: "Both searches start at 0 and check neighbors in list order. DFS here is the recursive one, which records a vertex when it is first entered.",
    },
    code: `graph = [
    [2, 4],     # 0
    [2],        # 1
    [0, 1, 3],  # 2
    [2],        # 3
    [0],        # 4
]`,
    choices: [
      {
        prompt: { id: "Urutan DFS", en: "DFS order" },
        options: [
          { id: "0, 2, 4, 1, 3", en: "0, 2, 4, 1, 3" },
          { id: "0, 2, 1, 3, 4", en: "0, 2, 1, 3, 4" },
          { id: "0, 4, 2, 3, 1", en: "0, 4, 2, 3, 1" },
        ],
      },
      {
        prompt: { id: "Vertex ketiga pada BFS", en: "Third vertex in BFS" },
        options: [
          { id: "1", en: "1" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "DFS menyelesaikan seluruh cabang 2, termasuk 1 dan 3, sebelum kembali ke 4. BFS memproses semua neighbor 0 dulu, yaitu 2 lalu 4, jadi vertex ketiganya 4.",
      en: "DFS finishes the whole branch of 2, including 1 and 3, before going back to 4. BFS handles all neighbors of 0 first, 2 and then 4, so its third vertex is 4.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "python-dfs-1-reachable",
    prompt: {
      id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex, boleh punya cycle. Tulis reachable(graph, start, goal) yang mengembalikan True jika ada jalur dari start ke goal. Vertex selalu bisa mencapai dirinya sendiri. Kedua vertex selalu ada.",
      en: "graph is a directed adjacency list with at most 100 vertices and may have cycles. Write reachable(graph, start, goal), which returns True when there is a path from start to goal. A vertex can always reach itself. Both vertices always exist.",
    },
    starter: `def reachable(graph, start, goal):
    pass`,
    solution: `def reachable(graph, start, goal):
    seen = set()

    def visit(u):
        if u == goal:
            return True
        seen.add(u)
        for v in graph[u]:
            if v not in seen and visit(v):
                return True
        return False

    return visit(start)`,
    explanation: {
      id: "seen mencegah pencarian berputar pada cycle. Hasil True harus diteruskan ke pemanggil. Kesalahan yang sering terjadi adalah memanggil visit(v) lalu membuang hasilnya.",
      en: "seen stops the search from going round a cycle. A True result has to be passed back to the caller. A common mistake is to call visit(v) and throw its result away.",
    },
    task: {
      type: "code",
      tests: [
        { call: "reachable([[1], [2], [0], []], 0, 2)", expected: "True" },
        { call: "reachable([[1], [2], [0], []], 0, 3)", expected: "False" },
        { call: "reachable([[]], 0, 0)", expected: "True", hidden: true },
        { call: "reachable([[1], []], 1, 0)", expected: "False", hidden: true },
        { call: "reachable([[1, 2], [0], [3], []], 0, 3)", expected: "True", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-dfs-1-stack-trace",
    prompt: {
      id: "DFS ini memakai stack sendiri. pop() mengambil elemen terakhir. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "This DFS keeps its own stack. pop() takes the last element. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    explanation: {
      id: "Neighbor 2 didorong sebelum 1, jadi 1 keluar lebih dulu. Karena itu urutannya 0, 1, 3, 2, berbeda dari versi rekursif. Vertex baru ditandai saat keluar dari stack.",
      en: "Neighbor 2 is pushed before 1, so 1 comes out first. That is why the order is 0, 1, 3, 2, unlike the recursive version. A vertex is marked only when it leaves the stack.",
    },
    task: {
      type: "trace",
      code: `graph = [[2, 1], [3], [], []]
seen = set()
order = []
stack = [0]
while stack:
    u = stack.pop()
    if u in seen:
        continue
    seen.add(u)
    order.append(u)
    stack.extend(graph[u])
print(order)`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["u", "stack", "order"] },
        { line: 11, visit: 2, variables: ["u", "stack", "order"] },
        { line: 11, visit: 3, variables: ["u", "stack", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "python-dfs-1-chain-cost",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once, for n ≥ 1. How many are there for n = 9, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "print untuk visit berjalan sekali untuk tiap dari n vertex. print untuk edge berjalan sekali untuk tiap dari n - 1 edge berarah. Totalnya 2n - 1, atau 17 untuk n = 9.",
      en: "The print for a visit runs once for each of the n vertices. The print for an edge runs once for each of the n - 1 directed edges. The total is 2n - 1, or 17 for n = 9.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    graph = [[] for _ in range(n)]
    for i in range(n - 1):
        graph[i].append(i + 1)
    seen = set()

    def visit(u):
        seen.add(u)
        print("visit", u)
        for v in graph[u]:
            print("edge", u, v)
            if v not in seen:
                visit(v)

    visit(0)`,
      call: "work(n)",
      n: 9,
      formula: "2n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "python-dfs-1-order",
    prompt: {
      id: "graph adalah adjacency list dengan paling banyak 100 vertex, boleh punya cycle. Tulis dfs_order(graph, start) dengan DFS rekursif: catat vertex saat pertama dimasuki, lalu periksa neighbornya sesuai urutan list. Kembalikan list berisi hanya vertex yang bisa dicapai. start selalu ada.",
      en: "graph is an adjacency list with at most 100 vertices and may have cycles. Write dfs_order(graph, start) with recursive DFS: record a vertex when it is first entered, then check its neighbors in list order. Return a list of only the reachable vertices. start always exists.",
    },
    starter: `def dfs_order(graph, start):
    pass`,
    solution: `def dfs_order(graph, start):
    seen = set()
    order = []

    def visit(u):
        seen.add(u)
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                visit(v)

    visit(start)
    return order`,
    explanation: {
      id: "seen dan order dibagi oleh semua panggilan. Kalau seen dibuat baru di tiap panggilan, cycle membuat rekursi terus berjalan sampai Python memberi RecursionError. Pemeriksaan seen dilakukan tepat sebelum masuk, karena cabang sebelumnya mungkin sudah mengunjungi vertex itu.",
      en: "seen and order are shared by all calls. If each call made a new seen, a cycle would keep the recursion going until Python raises RecursionError. The check happens right before entering, because an earlier branch may have visited that vertex already.",
    },
    task: {
      type: "code",
      tests: [
        { call: "dfs_order([[1, 3], [2], [], []], 0)", expected: "[0, 1, 2, 3]" },
        { call: "dfs_order([[1], [2], [0]], 2)", expected: "[2, 0, 1]" },
        { call: "dfs_order([[]], 0)", expected: "[0]", hidden: true },
        { call: "dfs_order([[1, 2], [2], [], [0]], 0)", expected: "[0, 1, 2]", hidden: true },
        { call: "dfs_order([[2, 1], [0, 3], [0, 1], [1]], 0)", expected: "[0, 2, 1, 3]", hidden: true },
      ],
    },
  },
];

export const dfs1: LevelContent = {
  lesson: {
    level: "dfs-1",
    sections: [
      {
        title: { id: "Masuk sedalam mungkin", en: "Go as deep as you can" },
        body: {
          id: "Bayangkan menjelajahi labirin sambil memegang tali. Kamu memilih satu lorong dan terus maju. Saat buntu, kamu mengikuti tali mundur ke persimpangan terakhir yang masih punya lorong baru.\n\nDepth-First Search, atau DFS, bekerja seperti itu. Ia mengikuti satu neighbor sejauh mungkin, baru kembali untuk mencoba yang lain.",
          en: "Imagine exploring a maze while holding a string. You pick one corridor and keep going. At a dead end you follow the string back to the last junction that still has a new corridor.\n\nDepth-First Search, or DFS, works like that. It follows one neighbor as far as possible, and only then returns to try another.",
        },
      },
      {
        title: { id: "DFS dengan rekursi", en: "DFS with recursion" },
        body: {
          id: "Rekursi cocok untuk DFS, karena call stack berperan sebagai tali. Setiap panggilan menandai vertexnya di set `seen`, lalu memanggil dirinya untuk setiap neighbor yang belum ditandai.\n\nDi program ini urutan masuknya 0, 1, 3, 2. Setelah 3 tidak punya neighbor, panggilannya selesai, lalu panggilan 1 selesai. Baru panggilan 0 melanjutkan loop ke neighbor 2. Vertex 2 melihat 3, tetapi 3 sudah ditandai.",
          en: "Recursion fits DFS, because the call stack plays the role of the string. Each call marks its vertex in the set `seen`, then calls itself for every neighbor not marked yet.\n\nIn this program the order of entry is 0, 1, 3, 2. Since 3 has no neighbors, its call ends, then the call for 1 ends. Only then does the call for 0 move on to neighbor 2. Vertex 2 sees 3, but 3 is already marked.",
        },
        code: `graph = [[1, 2], [3], [3], []]
seen = set()

def visit(u):
    seen.add(u)
    print(u)
    for v in graph[u]:
        if v not in seen:
            visit(v)

visit(0)`,
      },
      {
        title: { id: "DFS dengan stack sendiri", en: "DFS with your own stack" },
        body: {
          id: "Python membatasi kedalaman rekursi, biasanya sekitar 1000. Untuk graph yang sangat panjang, pakai list sebagai stack: ambil dengan `pop()`, lewati yang sudah ditandai, tandai, lalu masukkan semua neighbornya dengan `extend`.\n\nKarena yang terakhir masuk keluar pertama, neighbor terakhir diproses lebih dulu. Urutannya bisa berbeda dari versi rekursif, dan keduanya tetap DFS yang sah.",
          en: "Python limits the recursion depth, usually to about 1000. For a very long graph, use a list as a stack: take with `pop()`, skip what is marked, mark it, then add all its neighbors with `extend`.\n\nSince the last one in comes out first, the last neighbor is processed first. The order can differ from the recursive version, and both are still valid DFS.",
        },
      },
      {
        title: { id: "Biaya dan kegunaan", en: "Cost and uses" },
        body: {
          id: "Setiap vertex ditandai sekali dan setiap list neighbor dibaca sekali, jadi waktunya O(V + E). Memorinya O(V) untuk `seen` dan call stack. Versi dengan stack sendiri bisa menyimpan sampai sebanyak edge.\n\nDFS cocok untuk menjawab apakah tujuan bisa dicapai. Jalur yang ditemukannya tidak dijamin terpendek. Untuk langkah paling sedikit, pakai BFS.",
          en: "Every vertex is marked once and every neighbor list is read once, so the time is O(V + E). The memory is O(V) for `seen` and the call stack. The version with its own stack can hold as many entries as there are edges.\n\nDFS is good for answering whether a goal can be reached. The path it finds is not promised to be the shortest. For the fewest steps, use BFS.",
        },
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Lupa `seen`, sehingga cycle membuat rekursi berakhir dengan `RecursionError`. Membuat `seen` baru di setiap panggilan. Menulis `seen=set()` sebagai default parameter: set itu dibuat sekali saja dan terbawa ke pemanggilan berikutnya. Tidak meneruskan hasil `return` dari panggilan rekursif. Mengira DFS dari satu titik mencapai seluruh graph.\n\nUntuk melacak DFS rekursif, tulis call stack seperti tumpukan kartu. Setiap panggilan menambah satu kartu berisi vertex dan posisi loop-nya. Saat loop habis, kartu teratas diambil dan kartu di bawahnya melanjutkan dari posisi yang tersimpan.\n\nPerhatikan juga kapan hasil dicatat. Mencatat saat masuk dan mencatat saat keluar menghasilkan urutan yang berbeda. Tentukan mana yang diminta soal sebelum menulis kode. Lalu cek hasilnya dengan graph kecil yang punya cycle.",
          en: "Forgetting `seen`, so a cycle makes the recursion end with `RecursionError`. Creating a new `seen` in every call. Writing `seen=set()` as a default parameter: that set is created only once and carries over to later calls. Not passing on the `return` value of a recursive call. Assuming a DFS from one point reaches the whole graph.\n\nTo trace a recursive DFS, write the call stack like a pile of cards. Each call adds one card holding the vertex and its loop position. When the loop is done, the top card is removed and the card below continues from its saved position.\n\nAlso watch when a result is recorded. Recording on entry and recording on exit give different orders. Decide which one the task asks for before you write code. Then check the result on a small graph with a cycle.",
        },
      },
    ],
  },
  questions,
};

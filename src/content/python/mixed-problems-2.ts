import type { LevelContent, Question } from "../types";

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

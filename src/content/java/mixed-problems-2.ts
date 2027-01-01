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
    id: "java-mixed-problems-2-visit-order",
    prompt: fill,
    explanation: {
      id: "Ini breadth-first search. `head` menunjuk node yang sedang diproses, dan tetangga baru ditambahkan di belakang `queue` sesuai urutan daftarnya. Node 3 ditemukan dari node 2, jadi tidak dimasukkan lagi dari node 1. Biasanya queue ditulis dengan `ArrayDeque` dan `poll()`.",
      en: "This is a breadth-first search. `head` points at the node being processed, and new neighbors join the back of `queue` in list order. Node 3 is found from node 2, so node 1 does not add it again. The queue is usually written with an `ArrayDeque` and `poll()`.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] graph = {{2, 1}, {3}, {4, 3}, {}, {}};
    List<Integer> queue = new ArrayList<>();
    queue.add(0);
    Set<Integer> seen = new HashSet<>();
    seen.add(0);
    for (int head = 0; head < queue.size(); head++) {
        for (int neighbor : graph[queue.get(head)]) {
            if (seen.add(neighbor)) {
                queue.add(neighbor);
            }
        }
    }
}`,
      checkpoints: [
        { line: 10, visit: 2, variables: ["head", "queue"] },
        { line: 10, visit: 3, variables: ["head", "queue"] },
        { line: 10, visit: 4, variables: ["head", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "java-mixed-problems-2-remembered",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Ini rekursi dengan memoization. `println` di dalam method hanya berjalan saat sebuah nilai dihitung pertama kali, dan selesainya dari yang terkecil: 2, 3, 4, 5, lalu 6. `ways(5)` di akhir memakai nilai tersimpan tanpa `println` tambahan.",
      en: "This is recursion with memoization. The `println` inside the method runs only when a value is computed for the first time, and they finish from the smallest up: 2, 3, 4, 5, then 6. The final `ways(5)` uses the stored value without printing again.",
    },
    task: {
      type: "output",
      code: `Map<Integer, Integer> memo = new HashMap<>();

int ways(int n) {
    if (n <= 1) return 2;
    if (memo.containsKey(n)) return memo.get(n);
    int result = ways(n - 1) + ways(n - 2);
    memo.put(n, result);
    IO.println(n + " " + result);
    return result;
}

void main() {
    IO.println(ways(6));
    IO.println(ways(5));
}`,
    },
  },
  {
    ...base,
    id: "java-mixed-problems-2-cheapest-walk",
    prompt: {
      id: "grid punya 1 sampai 30 baris dan 1 sampai 30 kolom, semua baris sama panjang, dan setiap angka dari -1000 sampai 1000. Kamu mulai di kiri atas dan hanya boleh bergerak ke kanan atau ke bawah sampai kanan bawah. Tulis cheapestWalk(grid) yang mengembalikan jumlah terkecil dari semua sel yang dilewati, termasuk sel awal dan akhir. Mencoba semua jalur akan melewati batas operasi pada grid besar.",
      en: "grid has 1 to 30 rows and 1 to 30 columns, all rows have the same length, and every number is from -1000 to 1000. You start at the top left and may only move right or down until the bottom right. Write cheapestWalk(grid), which returns the smallest sum of all cells passed, including the first and last one. Trying every path will exceed the operation limit on a large grid.",
    },
    starter: `int cheapestWalk(int[][] grid) {
    return grid[0][0];
}`,
    solution: `int cheapestWalk(int[][] grid) {
    int[] best = new int[grid[0].length];
    for (int r = 0; r < grid.length; r++) {
        for (int c = 0; c < grid[0].length; c++) {
            if (r == 0) {
                best[c] = c == 0 ? grid[r][c] : best[c - 1] + grid[r][c];
            } else if (c == 0) {
                best[c] += grid[r][c];
            } else {
                best[c] = Math.min(best[c], best[c - 1]) + grid[r][c];
            }
        }
    }
    return best[best.length - 1];
}`,
    explanation: {
      id: "Ini dynamic programming pada tabel. Biaya terbaik sebuah sel adalah nilainya ditambah yang lebih kecil antara biaya dari atas dan dari kiri. Selalu memilih tetangga termurah berikutnya tidak menjamin jalur termurah.",
      en: "This is dynamic programming on a table. The best cost of a cell is its value plus the smaller of the cost from above and from the left. Always stepping to the cheapest next neighbor does not guarantee the cheapest path.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestWalk(new int[][]{{1, 3}, {2, 1}})", expected: "4" },
        { call: "cheapestWalk(new int[][]{{5}})", expected: "5" },
        { call: "cheapestWalk(new int[][]{{1, 2, 100}, {3, 100, 100}, {1, 1, 1}})", expected: "7", hidden: true },
        { call: "new int[]{cheapestWalk(new int[][]{{1, 2, 3}}), cheapestWalk(new int[][]{{1}, {2}, {3}})}", expected: "new int[]{6, 6}", hidden: true },
        { call: "cheapestWalk(new int[][]{{0, -4}, {2, 1}})", expected: "-3", hidden: true },
        { call: "cheapestWalk(new int[30][30])", expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-mixed-problems-2-deepest",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `record Node(Node left, Node right) {}

int measure(Node node) {
    if (node == null) return 0;
    return 1 + Math.max(measure(node.left()), measure(node.right()));
}

void main() {
    Node leaf = new Node(null, null);
    Node a = new Node(null, leaf);
    Node b = new Node(a, null);
    Node c = new Node(null, b);
    Node d = new Node(c, null);
    Node root = new Node(leaf, d);
    IO.println(measure(root));
}`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "5", en: "5" },
          { id: "7", en: "7" },
          { id: "6", en: "6" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "Method ini menghitung tinggi tree dalam jumlah node dengan DFS rekursif. Jalur terpanjang adalah root, d, c, b, a, leaf, yaitu 6 node. Jawaban 5 menghitung edge, bukan node.",
      en: "The method computes the height of the tree in nodes with a recursive DFS. The longest path is root, d, c, b, a, leaf, which is 6 nodes. The answer 5 counts edges, not nodes.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "java-mixed-problems-2-talks",
    prompt: fill,
    explanation: {
      id: "Ini greedy untuk interval: urutkan menurut waktu selesai, lalu ambil yang mulainya tidak lebih awal dari `end`. Interval {6, 9} mulai tepat saat {3, 6} selesai, jadi diterima karena syaratnya `>=`.",
      en: "This is greedy interval scheduling: sort by finishing time, then take each one that does not start before `end`. The interval {6, 9} starts exactly when {3, 6} ends, so it is accepted because the test is `>=`.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] talks = {{6, 9}, {3, 6}, {5, 7}, {9, 12}, {8, 10}};
    Arrays.sort(talks, (x, y) -> Integer.compare(x[1], y[1]));
    int end = 0;
    int count = 0;
    for (int[] talk : talks) {
        if (talk[0] >= end) {
            count++;
            end = talk[1];
        }
    }
}`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["count", "end"] },
        { line: 9, visit: 2, variables: ["count", "end"] },
        { line: 9, visit: 3, variables: ["count", "end"] },
      ],
    },
  },
  {
    ...base,
    id: "java-mixed-problems-2-islands",
    prompt: {
      id: "Ada n kota bernomor 0 sampai n - 1 (0 <= n <= 200). Setiap pasangan {a, b} di roads adalah jalan dua arah, dan ada paling banyak 1000 jalan. Jalan bisa berulang. Tulis countRegions(n, roads) yang mengembalikan banyaknya wilayah, yaitu kelompok kota yang saling terhubung langsung atau lewat kota lain.",
      en: "There are n cities numbered 0 to n - 1 (0 <= n <= 200). Each pair {a, b} in roads is a two-way road, and there are at most 1000 roads. A road may be listed more than once. Write countRegions(n, roads), which returns the number of regions, meaning groups of cities connected directly or through other cities.",
    },
    starter: `int countRegions(int n, int[][] roads) {
    return n - roads.length;
}`,
    solution: `int countRegions(int n, int[][] roads) {
    int[] parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    int regions = n;
    for (int[] road : roads) {
        int rootA = find(parent, road[0]);
        int rootB = find(parent, road[1]);
        if (rootA != rootB) {
            parent[rootA] = rootB;
            regions--;
        }
    }
    return regions;
}

int find(int[] parent, int x) {
    while (parent[x] != x) x = parent[x];
    return x;
}`,
    explanation: {
      id: "Ini menghitung connected component, bisa dengan union find atau DFS. Jumlah wilayah berkurang hanya saat sebuah jalan menyatukan dua kelompok berbeda. Karena itu `n - roads.length` salah saat ada siklus atau jalan berulang.",
      en: "This counts connected components, with union find or DFS. The number of regions drops only when a road joins two different groups. That is why `n - roads.length` is wrong with cycles or repeated roads.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countRegions(4, new int[][]{{0, 1}, {2, 3}})", expected: "2" },
        { call: "countRegions(3, new int[][]{})", expected: "3" },
        { call: "countRegions(3, new int[][]{{0, 1}, {1, 2}, {2, 0}})", expected: "1", hidden: true },
        { call: "new int[]{countRegions(0, new int[][]{}), countRegions(1, new int[][]{})}", expected: "new int[]{0, 1}", hidden: true },
        { call: "countRegions(4, new int[][]{{1, 2}, {2, 1}, {1, 2}})", expected: "3", hidden: true },
        { call: "countRegions(5, new int[][]{{0, 1}, {2, 3}, {1, 3}})", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-mixed-problems-2-right-view",
    prompt: { id: "Tulis semua output program, satu baris per IO.println().", en: "Write everything the program prints, one line per IO.println()." },
    ...varying(
      [7, 11, 28, 33, 44],
      (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39), int(40, 49)],
      ([a, b, c, d, e]) => {
        return {
          explanation: { id: `visit mencetak node pertama yang dicapainya di setiap kedalaman, dan anak kanan dikunjungi lebih dulu. Hasilnya nilai paling kanan di tiap tingkat. Di bawah ${c} tidak ada node, jadi ${d} dan ${e} dari sisi kiri ikut terlihat. Hanya mengikuti anak kanan akan berhenti di ${c}.`, en: `visit prints the first node it reaches at every depth, and the right child is visited first. That gives the rightmost value of each level. There is no node below ${c}, so ${d} and ${e} from the left side are seen too. Following only right children would stop at ${c}.` },
          task: { type: "output", code: `record Node(int value, Node left, Node right) {}

int seen = 0;

void visit(Node node, int depth) {
    if (node == null) return;
    if (depth == seen) {
        IO.println(depth + " " + node.value());
        seen++;
    }
    visit(node.right(), depth + 1);
    visit(node.left(), depth + 1);
}

void main() {
    Node e = new Node(${e}, null, null);
    Node d = new Node(${d}, e, null);
    Node b = new Node(${b}, null, d);
    Node c = new Node(${c}, null, null);
    visit(new Node(${a}, b, c), 0);
}` },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-mixed-problems-2-finish-times",
    prompt: { id: "Tugas i butuh time[i] hari dan baru boleh mulai setelah semua tugas di needs[i] selesai. Tugas yang tidak saling menunggu dikerjakan bersamaan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].", en: "Task i takes time[i] days and may only start after every task in needs[i] is done. Tasks that do not wait for each other run at the same time. Fill in the variables right after the given line has run. Write an array like [1, 2, 3]." },
    ...varying(
      [4, 7, 2, 8, 2],
      (int) => [int(2, 4), int(5, 7), int(1, 2), int(8, 9), int(1, 4)],
      ([a, b, c, d, e]) => {
        return {
          explanation: { id: `Sebuah tugas menunggu prasyaratnya yang paling lambat, bukan jumlah semuanya. Tugas 2 mulai di hari ${b}, bukan ${a + b}. Proyek selesai di hari ${a + d + e}, yaitu jalur terpanjang: tugas 0, 3, lalu 4. Itu lebih kecil dari jumlah semua waktu, ${a + b + c + d + e}.`, en: `A task waits for its slowest prerequisite, not for the sum of them. Task 2 starts on day ${b}, not ${a + b}. The project ends on day ${a + d + e}, the longest path: task 0, 3, then 4. That is less than the sum of all times, ${a + b + c + d + e}.` },
          task: {
            type: "trace",
            code: `void main() {
    int[] time = {${a}, ${b}, ${c}, ${d}, ${e}};
    int[][] needs = {{}, {}, {0, 1}, {0}, {2, 3}};
    int[] finish = new int[5];
    for (int task = 0; task < 5; task++) {
        int start = 0;
        for (int before : needs[task]) start = Math.max(start, finish[before]);
        finish[task] = start + time[task];
    }
    IO.println(Arrays.stream(finish).max().getAsInt());
}`,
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
    id: "java-mixed-problems-2-cables",
    prompt: { id: "Setiap data cables berisi dua desa dan harga kabelnya. Program memeriksa kabel dari yang termurah, dan memakainya hanya jika kedua desa belum terhubung lewat kabel yang sudah dipakai. Tulis semua output program, satu baris per IO.println().", en: "Every entry of cables holds two villages and the price of the cable. The program checks the cables from the cheapest one, and uses a cable only when its two villages are not yet connected by the cables already used. Write everything the program prints, one line per IO.println()." },
    ...varying(
      [1, 4, 5, 8, 9, 12],
      (int) => [int(1, 2), int(3, 4), int(5, 6), int(7, 8), int(9, 10), int(11, 12)],
      ([p, q, r, s, t, u]) => {
        return {
          explanation: { id: `Kabel 0-2 (${s}) lebih murah dari 3-4 (${t}), tetapi dilewati karena desa 0 dan 2 sudah terhubung lewat desa 1. Kalau asal mengambil empat kabel termurah, desa 4 tidak tersambung. Union find menjawab apakah dua desa sudah satu kelompok. Totalnya ${p + q + r + t}.`, en: `Cable 0-2 (${s}) is cheaper than 3-4 (${t}), but it is skipped because villages 0 and 2 are already connected through village 1. Just taking the four cheapest cables would leave village 4 out. Union find answers whether two villages are already in one group. The total is ${p + q + r + t}.` },
          task: { type: "output", code: `int[] parent = {0, 1, 2, 3, 4};

int find(int x) {
    while (parent[x] != x) x = parent[x];
    return x;
}

void main() {
    int[][] cables = {{0, 1, ${q}}, {3, 4, ${t}}, {0, 2, ${s}}, {2, 3, ${p}}, {1, 3, ${u}}, {1, 2, ${r}}};
    Arrays.sort(cables, (x, y) -> Integer.compare(x[2], y[2]));
    int total = 0;
    for (int[] cable : cables) {
        int rootA = find(cable[0]);
        int rootB = find(cable[1]);
        if (rootA == rootB) continue;
        parent[rootA] = rootB;
        total += cable[2];
        IO.println(cable[0] + " " + cable[1] + " " + cable[2]);
    }
    IO.println(total);
}` },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-mixed-problems-2-maze-state",
    prompt: { id: "Di sebuah labirin berbentuk grid kamu bergerak atas, bawah, kiri, atau kanan, satu langkah per sel. Kamu mencari jalan paling murah dari pintu masuk ke pintu keluar.", en: "In a maze shaped like a grid you move up, down, left or right, one step per cell. You look for the cheapest way from the entrance to the exit." },
    choices: [
      {
        prompt: { id: "Aturan 1: boleh memecah paling banyak satu tembok, dan dicari langkah paling sedikit dengan BFS. Set visited harus mengingat apa?", en: "Rule 1: you may break at most one wall, and want the fewest steps with BFS. What must the visited set remember?" },
        options: [
          { id: "Hanya apakah jatah sudah dipakai", en: "Only whether the break has been used" },
          { id: "Sel dan banyak langkah sampai ke sana", en: "The cell and the number of steps to get there" },
          { id: "Sel saja", en: "The cell only" },
          { id: "Sel dan apakah jatah memecah tembok sudah dipakai", en: "The cell and whether the wall break has been used" },
        ],
      },
      {
        prompt: { id: "Aturan 2: boleh memecah tembok sebanyak apa pun, tetapi tiap tembok menambah 5 langkah. Cara mana yang selalu benar?", en: "Rule 2: you may break any number of walls, but each one adds 5 steps. Which method is always correct?" },
        options: [
          { id: "Topological sort", en: "Topological sort" },
          { id: "Union find", en: "Union find" },
          { id: "BFS biasa", en: "Plain BFS" },
          { id: "Dijkstra", en: "Dijkstra" },
        ],
      },
    ],
    explanation: { id: `Sampai di sel yang sama dengan jatah masih utuh berbeda dengan sampai setelah memakainya: yang pertama masih bisa menembus tembok. Kalau hanya sel yang diingat, jalan itu bisa terbuang. Pada aturan 2 langkah berbiaya 1 atau 6, jadi BFS biasa tidak lagi benar, sedangkan Dijkstra benar untuk biaya yang tidak negatif.`, en: `Reaching a cell with the break still unused differs from reaching it after using it: the first can still pass a wall. When only the cell is remembered, that way can be lost. Under rule 2 a move costs 1 or 6, so plain BFS is no longer correct, while Dijkstra is correct for costs that are not negative.` },
    task: { type: "choice", answers: [3, 3] },
  },
  {
    ...base,
    id: "java-mixed-problems-2-teams",
    prompt: { id: "Setiap daftar berisi lawan dari tiap orang. split mencoba membagi semua orang ke tim 1 dan tim 2 sehingga dua lawan tidak pernah satu tim. Tulis semua output program, satu baris per IO.println().", en: "Each list holds the rivals of every person. split tries to put everyone into team 1 or team 2 so that two rivals are never in the same team. Write everything the program prints, one line per IO.println()." },
    explanation: { id: `Tim diberikan bergantian: lawan seseorang selalu masuk tim yang lain. Pada lingkaran berisi 4 orang, pergantian itu pas. Pada lingkaran berisi 7 orang ada dua lawan yang terpaksa satu tim, di sini 3 dan 4. Graph bisa dibagi dua seperti ini hanya jika tidak punya cycle dengan panjang ganjil.`, en: `Teams are handed out in turn: a rival always goes to the other team. In a ring of 4 people the turns fit. In a ring of 7 people two rivals are forced into one team, here 3 and 4. A graph can be split in two like this only when it has no cycle of odd length.` },
    task: { type: "output", code: `String split(int[][] graph) {
    int[] team = new int[graph.length];
    team[0] = 1;
    List<Integer> queue = new ArrayList<>(List.of(0));
    for (int head = 0; head < queue.size(); head++) {
        int u = queue.get(head);
        for (int v : graph[u]) {
            if (team[v] == 0) {
                team[v] = 3 - team[u];
                queue.add(v);
            } else if (team[v] == team[u]) {
                return "clash " + u + " " + v;
            }
        }
    }
    return Arrays.toString(team);
}

void main() {
    IO.println(split(new int[][]{{1, 3}, {2, 0}, {3, 1}, {0, 2}}));
    IO.println(split(new int[][]{{1, 6}, {2, 0}, {3, 1}, {4, 2}, {5, 3}, {6, 4}, {0, 5}}));
}` },
  },
  {
    ...base,
    id: "java-mixed-problems-2-tree-houses",
    prompt: { id: "Setiap node adalah rumah berisi uang. Dua rumah yang terhubung langsung (induk dan anak) tidak boleh diambil bersama. take adalah hasil terbaik jika node itu diambil, skip jika dilewati. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.", en: "Every node is a house holding money. Two directly connected houses (parent and child) cannot both be taken. take is the best result when the node is taken, skip when it is left. Fill in the variables right after the given line has run, for the call that runs it." },
    ...varying(
      [2, 3, 4, 3, 6],
      (int) => [int(2, 4), int(2, 3), int(2, 4), int(2, 4), int(6, 9)],
      ([a, b, c, d, e]) => {
        return {
          explanation: { id: `Anak selesai dihitung sebelum induknya. Pada node berisi ${b}, melewatinya (${c + d}) lebih baik daripada mengambilnya (${b}). Di akar, take = ${a} + ${c + d} + 0 = ${a + c + d}, tetapi skip = ${c + d} + ${e} = ${c + d + e} lebih besar. Jawaban itu memakai satu rumah di tingkat 1 dan dua di tingkat 2, jadi memilih tingkat ganjil atau genap saja akan melewatkannya.`, en: `Children are finished before their parent. At the node holding ${b}, leaving it (${c + d}) beats taking it (${b}). At the root, take = ${a} + ${c + d} + 0 = ${a + c + d}, but skip = ${c + d} + ${e} = ${c + d + e} is larger. That answer uses one house on level 1 and two on level 2, so choosing only the odd or only the even levels would miss it.` },
          task: {
            type: "trace",
            code: `record Node(int value, Node left, Node right) {}

int[] rob(Node node) {
    if (node == null) return new int[]{0, 0};
    int[] l = rob(node.left());
    int[] r = rob(node.right());
    int take = node.value() + l[1] + r[1];
    int skip = Math.max(l[0], l[1]) + Math.max(r[0], r[1]);
    return new int[]{take, skip};
}

void main() {
    Node c = new Node(${c}, null, null);
    Node d = new Node(${d}, null, null);
    Node b = new Node(${b}, c, d);
    Node e = new Node(${e}, null, null);
    int[] result = rob(new Node(${a}, b, e));
    IO.println(Math.max(result[0], result[1]));
}`,
            checkpoints: [
              { line: 8, visit: 3, variables: ["take", "skip"] },
              { line: 8, visit: 4, variables: ["take", "skip"] },
              { line: 8, visit: 5, variables: ["take", "skip"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-mixed-problems-2-count-ways",
    prompt: { id: "Apa hasil mystery(graph, 8) dengan graph berarah di method main?", en: "What does mystery(graph, 8) return for the directed graph in main?" },
    code: `int mystery(int[][] graph, int goal) {
    int[] dist = new int[graph.length];
    int[] ways = new int[graph.length];
    Arrays.fill(dist, -1);
    dist[0] = 0;
    ways[0] = 1;
    List<Integer> queue = new ArrayList<>(List.of(0));
    for (int head = 0; head < queue.size(); head++) {
        int u = queue.get(head);
        for (int v : graph[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                queue.add(v);
            }
            if (dist[v] == dist[u] + 1) ways[v] += ways[u];
        }
    }
    return ways[goal];
}

void main() {
    int[][] graph = {{1, 2, 3, 4, 5}, {6}, {6}, {7}, {7}, {7}, {7, 8}, {8}, {}};
}`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "5", en: "5" },
          { id: "3", en: "3" },
          { id: "7", en: "7" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: { id: `ways[v] hanya bertambah dari node yang tepat satu langkah lebih dekat ke 0, jadi yang dihitung adalah banyaknya jalur terpendek: 5. Semua jalur ada 7, tetapi jalur lewat edge 6 -> 7 lebih panjang. Panjang jalur terpendeknya 3, dan itu disimpan di dist, bukan di ways.`, en: `ways[v] only grows from nodes exactly one step closer to 0, so it counts the shortest paths: 5. There are 7 paths in all, but those using the edge 6 -> 7 are longer. The shortest length is 3, and that is kept in dist, not in ways.` },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "java-mixed-problems-2-flight-limit",
    prompt: { id: "Kota bernomor 0 sampai n - 1 (1 <= n <= 50). Setiap data flights berisi asal, tujuan, dan harga (0 sampai 1000) sebuah penerbangan satu arah. cheapestWithin(n, flights, from, to, k) harus mengembalikan total harga termurah untuk pergi dari kota from ke kota to dengan paling banyak k penerbangan (0 <= k <= 50), atau -1 jika tidak bisa. Kode ini salah untuk sebagian input. Perbaiki.", en: "Cities are numbered 0 to n - 1 (1 <= n <= 50). Every entry of flights holds the start, the end and the price (0 to 1000) of a one-way flight. cheapestWithin(n, flights, from, to, k) must return the cheapest total price of a trip from city from to city to using at most k flights (0 <= k <= 50), or -1 when that is impossible. This code is wrong for some inputs. Fix it." },
    starter: `int cheapestWithin(int n, int[][] flights, int from, int to, int k) {
    int[] cost = new int[n];
    Arrays.fill(cost, 1_000_000_000);
    cost[from] = 0;
    for (int round = 0; round < k; round++) {
        for (int[] flight : flights) {
            cost[flight[1]] = Math.min(cost[flight[1]], cost[flight[0]] + flight[2]);
        }
    }
    return cost[to] >= 1_000_000_000 ? -1 : cost[to];
}`,
    solution: `int cheapestWithin(int n, int[][] flights, int from, int to, int k) {
    int[] cost = new int[n];
    Arrays.fill(cost, 1_000_000_000);
    cost[from] = 0;
    for (int round = 0; round < k; round++) {
        int[] next = cost.clone();
        for (int[] flight : flights) {
            next[flight[1]] = Math.min(next[flight[1]], cost[flight[0]] + flight[2]);
        }
        cost = next;
    }
    return cost[to] >= 1_000_000_000 ? -1 : cost[to];
}`,
    explanation: { id: `Putaran ke-r harus menghitung jalan dengan paling banyak r penerbangan. Kalau harga baru langsung dipakai di putaran yang sama, beberapa penerbangan bisa tersambung dalam satu putaran dan batas k terlanggar. Baca harga dari hasil putaran sebelumnya dan tulis ke salinannya.`, en: `Round r must work out the trips with at most r flights. When a new price is used again in the same round, several flights can be chained in one round and the limit k is broken. Read the prices from the previous round and write into a copy.` },
    task: {
      type: "code",
      tests: [
        { call: "cheapestWithin(3, new int[][]{{0, 1, 5}, {1, 2, 5}, {0, 2, 20}}, 0, 2, 1)", expected: "20" },
        { call: "cheapestWithin(3, new int[][]{{0, 1, 5}, {1, 2, 5}, {0, 2, 20}}, 0, 2, 2)", expected: "10" },
        { call: "cheapestWithin(4, new int[][]{{0, 1, 1}, {1, 2, 1}, {2, 3, 1}}, 0, 3, 2)", expected: "-1", hidden: true },
        { call: "cheapestWithin(2, new int[][]{}, 1, 1, 0)", expected: "0", hidden: true },
        { call: "cheapestWithin(3, new int[][]{{0, 1, 4}}, 0, 2, 5)", expected: "-1", hidden: true },
        { call: "cheapestWithin(3, new int[][]{{0, 1, 1}, {1, 2, 1}}, 0, 1, 2)", expected: "1", hidden: true },
        { call: "cheapestWithin(5, new int[][]{{0, 1, 2}, {1, 2, 2}, {2, 4, 2}, {0, 3, 9}, {3, 4, 9}}, 0, 4, 2)", expected: "18", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-mixed-problems-2-climb",
    prompt: { id: "grid berisi ketinggian bulat dari 0 sampai 10000, dengan 1 sampai 19 baris dan 1 sampai 19 kolom, semua baris sama panjang. Sebuah jalur mulai di sel mana pun, bergerak atas, bawah, kiri, atau kanan, dan setiap langkah harus ke sel yang LEBIH tinggi. Tulis longestClimb(grid) yang mengembalikan banyak sel pada jalur terpanjang. Mencoba semua jalur satu per satu akan melewati batas operasi pada input besar.", en: "grid holds whole number heights from 0 to 10000, with 1 to 19 rows and 1 to 19 columns, all rows equally long. A trail starts at any cell, moves up, down, left or right, and every step must go to a HIGHER cell. Write longestClimb(grid), which returns the number of cells on the longest trail. Trying every trail one by one will exceed the operation limit on large input." },
    starter: `int longestClimb(int[][] grid) {
    return 1;
}`,
    solution: `int longestClimb(int[][] grid) {
    int[][] memo = new int[grid.length][grid[0].length];
    int longest = 0;
    for (int r = 0; r < grid.length; r++) {
        for (int c = 0; c < grid[0].length; c++) {
            longest = Math.max(longest, bestFrom(grid, memo, r, c));
        }
    }
    return longest;
}

int bestFrom(int[][] grid, int[][] memo, int r, int c) {
    if (memo[r][c] > 0) return memo[r][c];
    int best = 1;
    int[][] moves = {{r - 1, c}, {r + 1, c}, {r, c - 1}, {r, c + 1}};
    for (int[] m : moves) {
        if (m[0] >= 0 && m[0] < grid.length && m[1] >= 0 && m[1] < grid[0].length && grid[m[0]][m[1]] > grid[r][c]) {
            best = Math.max(best, 1 + bestFrom(grid, memo, m[0], m[1]));
        }
    }
    memo[r][c] = best;
    return best;
}`,
    explanation: { id: `Panjang jalur terpanjang yang mulai di sebuah sel hanya bergantung pada sel itu, bukan pada cara sampai ke sana. Simpan hasilnya (memoization), maka setiap sel dihitung sekali: O(baris x kolom). Tidak perlu tanda visited, karena jalur yang selalu naik tidak bisa kembali.`, en: `The longest trail starting at a cell depends only on that cell, not on how you got there. Store the result (memoization), and each cell is computed once: O(rows x columns). No visited mark is needed, because a trail that always climbs cannot come back.` },
    task: {
      type: "code",
      tests: [
        { call: "longestClimb(new int[][]{{1, 2}, {4, 3}})", expected: "4" },
        { call: "longestClimb(new int[][]{{7}})", expected: "1" },
        { call: "longestClimb(new int[][]{{5, 5}, {5, 5}})", expected: "1", hidden: true },
        { call: "longestClimb(new int[][]{{9, 9, 4}, {6, 6, 8}, {2, 1, 1}})", expected: "4", hidden: true },
        { call: "longestClimb(new int[][]{{3, 2, 1}})", expected: "3", hidden: true },
        { call: "longestClimb(IntStream.range(0, 18).mapToObj(r -> IntStream.range(0, 18).map(c -> r + c).toArray()).toArray(int[][]::new))", expected: "35", hidden: true },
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
          id: "Soalnya: ada anak tangga dengan biaya masing-masing. Kamu boleh naik 1 atau 2 anak tangga. Cari biaya termurah untuk berdiri di anak tangga terakhir, mulai dari yang pertama.\n\n`best[i]` berarti biaya termurah sampai anak tangga `i`. Baris 4 dan 5 mengisi dua nilai awal, yaitu 6 dan 6 + 7 = 13. Baris 7 memilih yang lebih murah dari dua anak tangga sebelumnya. Untuk `i` = 2 hasilnya 6 + 3 = 9. Untuk `i` = 3 hasilnya 9 + 5 = 14. Program mencetak 14.",
          en: "The problem: each stair step has a cost. You may climb 1 or 2 steps. Find the cheapest cost to stand on the last step, starting on the first.\n\n`best[i]` means the cheapest cost to reach step `i`. Lines 4 and 5 fill the two starting values, 6 and 6 + 7 = 13. Line 7 picks the cheaper of the two earlier steps. For `i` = 2 the result is 6 + 3 = 9. For `i` = 3 the result is 9 + 5 = 14. The program prints 14.",
        },
        code: `void main() {
    int[] cost = {6, 7, 3, 5};
    int[] best = new int[cost.length];
    best[0] = cost[0];
    best[1] = cost[0] + cost[1];
    for (int i = 2; i < cost.length; i++) {
        best[i] = Math.min(best[i - 1], best[i - 2]) + cost[i];
    }
    IO.println(best[cost.length - 1]);
}`,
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

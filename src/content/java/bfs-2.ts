import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "bfs-2" };

const questions: Question[] = [
  {
    ...base,
    id: "java-bfs-2-dist-trace",
    prompt: {
      id: "Edge tidak berarah dan tanpa bobot. dist[v] bernilai -1 selama v belum ditemukan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1].",
      en: "The edges are undirected and unweighted. dist[v] is -1 while v has not been found. Fill in the variables right after the given line has run. Write an array like [0, 1].",
    },
    explanation: {
      id: "Jarak neighbor baru adalah jarak u ditambah 1, dan diisi sekali saja. Vertex 1 mendapat jarak 2 lewat vertex 3. Saat vertex 2 diproses, dist[1] bukan -1 lagi, jadi tidak berubah.",
      en: "The distance of a new neighbor is the distance of u plus 1, and it is set only once. Vertex 1 gets distance 2 through vertex 3. When vertex 2 is processed, dist[1] is no longer -1, so it does not change.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] graph = {{3, 2}, {3, 2, 4}, {0, 1}, {0, 1}, {1}};
    int[] dist = {0, -1, -1, -1, -1};
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    queue.add(0);
    while (!queue.isEmpty()) {
        int u = queue.poll();
        for (int v : graph[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                queue.add(v);
            }
        }
    }
    IO.println(Arrays.toString(dist));
}`,
      checkpoints: [
        { line: 10, visit: 2, variables: ["u", "dist"] },
        { line: 10, visit: 3, variables: ["u", "dist"] },
        { line: 10, visit: 4, variables: ["u", "dist"] },
      ],
    },
  },
  {
    ...base,
    id: "java-bfs-2-which-path",
    prompt: {
      id: "BFS mulai dari 0. parent[v] diisi saat v pertama kali ditemukan, dan neighbor diperiksa sesuai urutan daftar. Jalur ke 4 dibaca dengan mengikuti parent.",
      en: "BFS starts at 0. parent[v] is set when v is first found, and neighbors are checked in list order. The path to 4 is read by following parent.",
    },
    code: `int[][] graph = {
    {2, 1},     // 0
    {0, 3},     // 1
    {0, 3},     // 2
    {1, 2, 4},  // 3
    {3},        // 4
};

void main() {
}`,
    choices: [
      {
        prompt: { id: "parent[3]", en: "parent[3]" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Jalur terpendek yang dihasilkan", en: "The shortest path produced" },
        options: [
          { id: "0, 2, 3, 4", en: "0, 2, 3, 4" },
          { id: "0, 1, 3, 4", en: "0, 1, 3, 4" },
          { id: "0, 4", en: "0, 4" },
        ],
      },
    ],
    explanation: {
      id: "Dari 0, vertex 2 masuk queue sebelum 1, sehingga 2 yang pertama menemukan 3, walaupun daftar 3 menyebut 1 lebih dulu. Ada dua jalur terpendek berpanjang 3 edge, dan urutan BFS menentukan mana yang dipilih.",
      en: "From 0, vertex 2 enters the queue before 1, so 2 is the one that first finds 3, even though the list of 3 names 1 first. There are two shortest paths with 3 edges, and the BFS order decides which one is picked.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "java-bfs-2-steps",
    prompt: {
      id: "graph adalah adjacency list tanpa bobot dengan paling banyak 100 vertex, boleh berarah. Tulis steps(graph, start, goal) yang mengembalikan jumlah edge paling sedikit dari start ke goal. Jika start sama dengan goal, hasilnya 0. Jika goal tidak bisa dicapai, hasilnya -1. Kedua vertex selalu ada.",
      en: "graph is an unweighted adjacency list with at most 100 vertices and may be directed. Write steps(graph, start, goal), which returns the fewest edges from start to goal. If start equals goal, the result is 0. If goal cannot be reached, the result is -1. Both vertices always exist.",
    },
    starter: `int steps(int[][] graph, int start, int goal) {
    return 0;
}`,
    solution: `int steps(int[][] graph, int start, int goal) {
    int[] dist = new int[graph.length];
    Arrays.fill(dist, -1);
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    dist[start] = 0;
    queue.add(start);
    while (!queue.isEmpty()) {
        int u = queue.poll();
        if (u == goal) return dist[u];
        for (int v : graph[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                queue.add(v);
            }
        }
    }
    return -1;
}`,
    explanation: {
      id: "BFS menemukan vertex berurutan menurut jarak, jadi saat goal keluar dari queue jaraknya sudah minimum. Array dist diisi -1 dulu, karena nilai awal 0 bisa tertukar dengan jarak ke start. Menghitung banyaknya vertex yang sudah diproses bukan jarak.",
      en: "BFS finds vertices in order of distance, so when goal leaves the queue its distance is already the smallest. The dist array is filled with -1 first, because the default 0 could be mistaken for the distance to start. The number of vertices processed so far is not the distance.",
    },
    task: {
      type: "code",
      tests: [
        { call: "steps(new int[][]{{1, 2}, {3}, {3}, {}}, 0, 3)", expected: "2" },
        { call: "steps(new int[][]{{1}, {}}, 1, 0)", expected: "-1" },
        { call: "steps(new int[][]{{}}, 0, 0)", expected: "0", hidden: true },
        { call: "steps(new int[][]{{1, 3}, {2}, {4}, {4}, {}}, 0, 4)", expected: "2", hidden: true },
        { call: "steps(new int[][]{{1}, {2}, {0}, {}}, 0, 3)", expected: "-1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-bfs-2-grid-output",
    prompt: {
      id: "Pada grid, 0 adalah jalan dan 1 adalah tembok. Gerak hanya ke bawah, atas, kanan, dan kiri. Tulis semua output program, satu baris per IO.println().",
      en: "In the grid, 0 is open and 1 is a wall. Moves go only down, up, right and left. Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Sel dicetak saat keluar dari queue, beserta jaraknya. Arah diperiksa dengan urutan bawah, atas, kanan, kiri. Tembok di (0, 1) dan (1, 1) memaksa jalur turun dulu, sehingga sel (0, 2) baru dicapai pada jarak 6. Batas diperiksa lebih dulu, karena index -1 membuat ArrayIndexOutOfBoundsException.",
      en: "A cell is printed when it leaves the queue, with its distance. Directions are checked in the order down, up, right, left. The walls at (0, 1) and (1, 1) force the route down first, so cell (0, 2) is reached only at distance 6. The bounds are checked first, because index -1 causes an ArrayIndexOutOfBoundsException.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[][] grid = {{0, 1, 0}, {0, 1, 0}, {0, 0, 0}};
    int[][] moves = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    boolean[][] seen = new boolean[3][3];
    ArrayDeque<int[]> queue = new ArrayDeque<>();
    seen[0][0] = true;
    queue.add(new int[]{0, 0, 0});
    while (!queue.isEmpty()) {
        int[] cell = queue.poll();
        IO.println(cell[0] + " " + cell[1] + " " + cell[2]);
        for (int[] move : moves) {
            int r = cell[0] + move[0];
            int c = cell[1] + move[1];
            if (r >= 0 && r < 3 && c >= 0 && c < 3 && grid[r][c] == 0 && !seen[r][c]) {
                seen[r][c] = true;
                queue.add(new int[]{r, c, cell[2] + 1});
            }
        }
    }
}`,
    },
  },
  {
    ...base,
    id: "java-bfs-2-weights",
    prompt: {
      id: "Graph berarah dengan bobot: 0 -> 1 berbobot 8, 0 -> 2 berbobot 3, dan 2 -> 1 berbobot 1. Jarak adalah jumlah bobot. BFS biasa mengabaikan bobot.",
      en: "A directed weighted graph: 0 -> 1 has weight 8, 0 -> 2 has weight 3 and 2 -> 1 has weight 1. Distance is the sum of weights. Plain BFS ignores weights.",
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
          { id: "8", en: "8" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "BFS meminimalkan jumlah edge, jadi ia memilih edge langsung yang hanya satu langkah. Total bobot jalur itu 8, padahal lewat 2 hanya 3 + 1 = 4. BFS benar untuk jarak hanya jika semua edge sama beratnya.",
      en: "BFS minimizes the number of edges, so it picks the direct edge, which is one step. That path weighs 8, while going through 2 costs only 3 + 1 = 4. BFS gives correct distances only when all edges weigh the same.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "java-bfs-2-grid-steps",
    prompt: {
      id: "grid berisi 0 (jalan) dan 1 (tembok), dengan semua baris sama panjang, minimal satu sel, dan paling banyak 20 baris serta 20 kolom. Tulis gridSteps(grid) yang mengembalikan jumlah langkah paling sedikit dari sel kiri atas ke sel kanan bawah, bergerak hanya ke atas, bawah, kiri, atau kanan lewat sel 0. Jika tidak bisa, termasuk saat sel awal atau tujuan adalah tembok, kembalikan -1.",
      en: "grid holds 0 (open) and 1 (wall), all rows have the same length, there is at least one cell, and there are at most 20 rows and 20 columns. Write gridSteps(grid), which returns the fewest moves from the top left cell to the bottom right cell, moving only up, down, left or right through 0 cells. If that is impossible, including when the start or goal is a wall, return -1.",
    },
    starter: `int gridSteps(int[][] grid) {
    return 0;
}`,
    solution: `int gridSteps(int[][] grid) {
    if (grid[0][0] == 1) return -1;
    int rows = grid.length;
    int cols = grid[0].length;
    int[][] moves = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    boolean[][] seen = new boolean[rows][cols];
    ArrayDeque<int[]> queue = new ArrayDeque<>();
    seen[0][0] = true;
    queue.add(new int[]{0, 0, 0});
    while (!queue.isEmpty()) {
        int[] cell = queue.poll();
        if (cell[0] == rows - 1 && cell[1] == cols - 1) return cell[2];
        for (int[] move : moves) {
            int r = cell[0] + move[0];
            int c = cell[1] + move[1];
            if (r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] == 0 && !seen[r][c]) {
                seen[r][c] = true;
                queue.add(new int[]{r, c, cell[2] + 1});
            }
        }
    }
    return -1;
}`,
    explanation: {
      id: "Sel adalah vertex, dan sel bebas yang bersebelahan terhubung oleh edge. BFS memberi jumlah langkah minimum. Hanya bergerak ke kanan dan bawah tidak cukup, karena jalur bisa harus naik atau mundur.",
      en: "Cells are vertices, and neighboring open cells are linked by edges. BFS gives the fewest moves. Moving only right and down is not enough, because a route may have to go up or back.",
    },
    task: {
      type: "code",
      tests: [
        { call: "gridSteps(new int[][]{{0, 0}, {1, 0}})", expected: "2" },
        { call: "gridSteps(new int[][]{{0, 1}, {1, 0}})", expected: "-1" },
        { call: "gridSteps(new int[][]{{0}})", expected: "0", hidden: true },
        { call: "gridSteps(new int[][]{{1, 0}})", expected: "-1", hidden: true },
        { call: "gridSteps(new int[][]{{0, 0}, {0, 1}})", expected: "-1", hidden: true },
        { call: "gridSteps(new int[][]{{0, 1, 0, 0, 0}, {0, 1, 0, 1, 0}, {0, 0, 0, 1, 0}})", expected: "10", hidden: true },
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
          id: "Array `dist` menyimpan jarak dan sekaligus menjadi catatan visited: -1 berarti belum ditemukan. Array `parent` menyimpan dari mana vertex pertama kali ditemukan.\n\nDi program ini, 3 ditemukan dari 1, sehingga `parent[3]` = 1 dan `dist[3]` = 2. Untuk membaca jalur, mulai dari tujuan dan ikuti `parent` sampai -1. `path.addFirst(v)` menaruh setiap vertex di depan, sehingga hasilnya langsung urut: 0, 1, 3.\n\nJalur 0, 2, 3 sama pendeknya. Yang terpilih bergantung pada urutan neighbor.",
          en: "The array `dist` keeps distances and also serves as the visited record: -1 means not found yet. The array `parent` keeps where a vertex was first found from.\n\nIn this program, 3 is found from 1, so `parent[3]` = 1 and `dist[3]` = 2. To read the path, start at the goal and follow `parent` until -1. `path.addFirst(v)` puts each vertex at the front, so the result is already in order: 0, 1, 3.\n\nThe path 0, 2, 3 is just as short. Which one is picked depends on neighbor order.",
        },
        code: `void main() {
    int[][] graph = {{1, 2}, {3}, {3}, {}};
    int[] dist = {0, -1, -1, -1};
    int[] parent = {-1, -1, -1, -1};
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    queue.add(0);
    while (!queue.isEmpty()) {
        int u = queue.poll();
        for (int v : graph[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                parent[v] = u;
                queue.add(v);
            }
        }
    }
    List<Integer> path = new ArrayList<>();
    for (int v = 3; v != -1; v = parent[v]) {
        path.addFirst(v);
    }
    IO.println(dist[3] + " " + path);
}`,
      },
      {
        title: { id: "Grid juga graph", en: "A grid is a graph too" },
        body: {
          id: "Pada grid, setiap sel adalah vertex, dan sel bebas yang bersebelahan dihubungkan edge. Kamu tidak perlu membangun adjacency list. Cukup hitung empat arah dari sel saat ini.\n\nUntuk setiap arah, periksa tiga hal: masih di dalam grid, bukan tembok, dan belum dikunjungi. Cek batas dulu, misalnya `r >= 0 && r < rows`, karena `&&` berhenti begitu satu syarat bernilai `false`. Simpan sel yang sudah dikunjungi di `boolean[][] seen`. Waktunya sebanding dengan jumlah sel.",
          en: "In a grid, every cell is a vertex, and neighboring open cells are linked by edges. You do not need to build an adjacency list. Just work out the four directions from the current cell.\n\nFor each direction, check three things: still inside the grid, not a wall and not visited. Check the bounds first, for example `r >= 0 && r < rows`, because `&&` stops as soon as one condition is `false`. Keep visited cells in a `boolean[][] seen`. The time is in proportion to the number of cells.",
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

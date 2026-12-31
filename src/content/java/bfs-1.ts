import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bfs-1" };
const rules = {
  id: "graph[u] adalah daftar neighbor u. Neighbor diperiksa sesuai urutan di daftar.",
  en: "graph[u] is the neighbor list of u. Neighbors are checked in the order of the list.",
};

const questions: Question[] = [
  {
    ...base,
    id: "java-bfs-1-queue-trace",
    prompt: {
      id: `${rules.id} Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].`,
      en: `${rules.en} Fill in the variables right after the given line has run. Write a list like [1, 2].`,
    },
    explanation: {
      id: "poll() mengambil dari depan queue. Vertex 3 dan 1 masuk saat 0 diproses, dengan urutan itu, lalu 2 masuk saat 3 diproses. Saat 1 diproses, seen[2] sudah true sehingga 2 tidak masuk dua kali.",
      en: "poll() takes from the front of the queue. Vertices 3 and 1 enter while 0 is processed, in that order, then 2 enters while 3 is processed. When 1 is processed, seen[2] is already true, so 2 does not enter twice.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] graph = {{3, 1}, {2}, {}, {2}};
    boolean[] seen = new boolean[4];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    seen[0] = true;
    queue.add(0);
    List<Integer> order = new ArrayList<>();
    while (!queue.isEmpty()) {
        int u = queue.poll();
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
        order.add(u);
    }
    IO.println(order);
}`,
      checkpoints: [
        { line: 16, visit: 1, variables: ["u", "order"] },
        { line: 16, visit: 2, variables: ["u", "order"] },
        { line: 16, visit: 3, variables: ["u", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "java-bfs-1-order",
    prompt: {
      id: "BFS mulai dari vertex 0 pada graph ini. Neighbor diperiksa sesuai urutan di daftar.",
      en: "BFS starts at vertex 0 on this graph. Neighbors are checked in the order of the list.",
    },
    code: `int[][] graph = {
    {4, 2},  // 0
    {2},     // 1
    {0, 1},  // 2
    {4},     // 3
    {0, 3},  // 4
};

void main() {
}`,
    choices: [
      {
        prompt: { id: "Urutan vertex diproses", en: "Order in which vertices are processed" },
        options: [
          { id: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" },
          { id: "0, 4, 3, 2, 1", en: "0, 4, 3, 2, 1" },
          { id: "0, 4, 2, 3, 1", en: "0, 4, 2, 3, 1" },
        ],
      },
    ],
    explanation: {
      id: "Daftar 0 adalah {4, 2}, jadi 4 masuk queue sebelum 2. Karena 4 diproses lebih dulu, neighbornya 3 masuk sebelum 1. Urutan 0, 4, 3, 2, 1 adalah urutan DFS rekursif, yang masuk terus ke dalam.",
      en: "The list of 0 is {4, 2}, so 4 enters the queue before 2. Because 4 is processed first, its neighbor 3 enters before 1. The order 0, 4, 3, 2, 1 is the order of a recursive DFS, which keeps going deeper.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "java-bfs-1-bfs-order",
    prompt: {
      id: `${rules.id} Tulis bfsOrder(graph, start) yang mengembalikan list vertex yang bisa dicapai dari start, dalam urutan BFS. Setiap vertex muncul sekali. Graph punya paling banyak 100 vertex, boleh punya cycle, dan start selalu ada.`,
      en: `${rules.en} Write bfsOrder(graph, start), which returns a list of the vertices reachable from start in BFS order. Every vertex appears once. The graph has at most 100 vertices, may have cycles, and start always exists.`,
    },
    starter: `List<Integer> bfsOrder(int[][] graph, int start) {
    return new ArrayList<>();
}`,
    solution: `List<Integer> bfsOrder(int[][] graph, int start) {
    boolean[] seen = new boolean[graph.length];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    List<Integer> order = new ArrayList<>();
    seen[start] = true;
    queue.add(start);
    while (!queue.isEmpty()) {
        int u = queue.poll();
        order.add(u);
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
    }
    return order;
}`,
    explanation: {
      id: "Tandai vertex saat ia masuk queue, bukan saat diproses. Kalau tidak, vertex dengan dua pendahulu bisa masuk dua kali. Urutan hasil adalah urutan vertex keluar dari queue.",
      en: "Mark a vertex when it enters the queue, not when it is processed. Otherwise a vertex with two predecessors can enter twice. The result is the order in which vertices leave the queue.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bfsOrder(new int[][]{{1, 2}, {0, 3}, {0, 3}, {1, 2}}, 0)", expected: "List.of(0, 1, 2, 3)" },
        { call: "bfsOrder(new int[][]{{1}, {2}, {0}}, 1)", expected: "List.of(1, 2, 0)" },
        { call: "bfsOrder(new int[][]{{}}, 0)", expected: "List.of(0)", hidden: true },
        { call: "bfsOrder(new int[][]{{1}, {0}, {3}, {2}}, 2)", expected: "List.of(2, 3)", hidden: true },
        { call: "bfsOrder(new int[][]{{3, 1}, {2}, {}, {2}}, 0)", expected: "List.of(0, 3, 1, 2)", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-bfs-1-levels-output",
    prompt: {
      id: "Program ini memproses graph level demi level. Tulis semua output program, satu baris per IO.println().",
      en: "This program processes a graph level by level. Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Setiap putaran while mengolah tepat satu level. Level 0 berisi 4, level 1 berisi 2 dan 5, level 2 berisi 0 dan 3, lalu level 3 berisi 1. Vertex 3 hanya dicatat sekali walaupun dicapai dari 2 dan 5.",
      en: "Each turn of the while loop handles exactly one level. Level 0 holds 4, level 1 holds 2 and 5, level 2 holds 0 and 3, and level 3 holds 1. Vertex 3 is recorded once even though both 2 and 5 reach it.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[][] graph = {{1}, {}, {0, 3}, {1}, {2, 5}, {3}};
    boolean[] seen = new boolean[6];
    seen[4] = true;
    List<Integer> level = List.of(4);
    while (!level.isEmpty()) {
        IO.println(level);
        List<Integer> following = new ArrayList<>();
        for (int u : level) {
            for (int v : graph[u]) {
                if (!seen[v]) {
                    seen[v] = true;
                    following.add(v);
                }
            }
        }
        level = following;
    }
}`,
    },
  },
  {
    ...base,
    id: "java-bfs-1-path-cost",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once, for n ≥ 1. How many are there for n = 9, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Graph ini berupa satu rantai dengan n - 1 edge tidak berarah. Setiap list neighbor dibaca sekali, sehingga setiap edge diperiksa dari kedua ujungnya: 2n - 2, atau 16 untuk n = 9. BFS membaca tiap list sekali saja.",
      en: "The graph is one chain with n - 1 undirected edges. Every neighbor list is read once, so each edge is checked from both ends: 2n - 2, or 16 for n = 9. BFS reads each list only once.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        graph.add(new ArrayList<>());
    }
    for (int i = 1; i < n; i++) {
        graph.get(i - 1).add(i);
        graph.get(i).add(i - 1);
    }
    boolean[] seen = new boolean[n];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    seen[0] = true;
    queue.add(0);
    while (!queue.isEmpty()) {
        for (int v : graph.get(queue.poll())) {
            IO.println(v);
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
    }
}`,
      call: "work(n)",
      n: 9,
      formula: "2n-2",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "java-bfs-1-level-groups",
    prompt: {
      id: `${rules.id} Tulis levelGroups(graph, start) yang mengembalikan list level: elemen pertama berisi start saja, berikutnya vertex berjarak satu edge, lalu dua edge, dan seterusnya. Di dalam satu level, vertex diurutkan sesuai saat ditemukan BFS. Vertex yang tidak bisa dicapai tidak ikut. Graph punya paling banyak 100 vertex dan start selalu ada.`,
      en: `${rules.en} Write levelGroups(graph, start), which returns a list of levels: first a level holding only start, then the vertices one edge away, then two edges away, and so on. Inside a level, vertices are in the order BFS finds them. Unreachable vertices are left out. The graph has at most 100 vertices and start always exists.`,
    },
    starter: `List<List<Integer>> levelGroups(int[][] graph, int start) {
    return new ArrayList<>();
}`,
    solution: `List<List<Integer>> levelGroups(int[][] graph, int start) {
    boolean[] seen = new boolean[graph.length];
    List<List<Integer>> levels = new ArrayList<>();
    List<Integer> level = List.of(start);
    seen[start] = true;
    while (!level.isEmpty()) {
        levels.add(level);
        List<Integer> following = new ArrayList<>();
        for (int u : level) {
            for (int v : graph[u]) {
                if (!seen[v]) {
                    seen[v] = true;
                    following.add(v);
                }
            }
        }
        level = following;
    }
    return levels;
}`,
    explanation: {
      id: "Kumpulkan neighbor baru ke list following, lalu jadikan following sebagai level berikutnya. Cara lain adalah mencatat ukuran queue di awal setiap level. Tanpa batas seperti itu, level akan tercampur.",
      en: "Collect new neighbors into a list following, then make it the next level. Another way is to note the queue size at the start of each level. Without such a border the levels get mixed.",
    },
    task: {
      type: "code",
      tests: [
        { call: "levelGroups(new int[][]{{1, 2}, {3}, {3}, {}}, 0)", expected: "List.of(List.of(0), List.of(1, 2), List.of(3))" },
        { call: "levelGroups(new int[][]{{1}, {0}}, 1)", expected: "List.of(List.of(1), List.of(0))" },
        { call: "levelGroups(new int[][]{{}}, 0)", expected: "List.of(List.of(0))", hidden: true },
        { call: "levelGroups(new int[][]{{2, 1}, {}, {3}, {}, {}}, 0)", expected: "List.of(List.of(0), List.of(2, 1), List.of(3))", hidden: true },
        { call: "levelGroups(new int[][]{{1}, {2}, {0}}, 2)", expected: "List.of(List.of(2), List.of(0), List.of(1))", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-bfs-1-late-mark",
    prompt: {
      id: "BFS ini baru menandai vertex saat ia keluar dari queue. Tulis semua output program, satu baris per IO.println().",
      en: "This BFS marks a vertex only when it leaves the queue. Write everything the program prints, one line per IO.println().",
    },
    ...varying(
      [5, 2],
      (int) => [int(3, 8), int(2, 5)],
      ([k, s]) => ({
        explanation: {
          id: `Vertex 0 punya ${k} neighbor, dan masing-masing menunjuk ke ${s} vertex yang sama di level 2. Vertex level 2 belum ditandai selama level 1 diproses, jadi tiap vertex itu masuk ${k} kali. Total yang masuk queue 1 + ${k} + ${k * s} = ${1 + k + k * s}, padahal vertex berbeda hanya ${1 + k + s}. Tandai saat masuk queue agar tidak terjadi.`,
          en: `Vertex 0 has ${k} neighbors, and each of them points at the same vertices on level 2 (${s} of them). A level 2 vertex is still unmarked while level 1 is processed, so each one enters ${k} times. In total 1 + ${k} + ${k * s} = ${1 + k + k * s} entries go into the queue, while there are only ${1 + k + s} different vertices. Mark on entry to avoid this.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int k = ${k};
    int s = ${s};
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i <= k + s; i++) {
        graph.add(new ArrayList<>());
    }
    for (int i = 1; i <= k; i++) {
        graph.get(0).add(i);
        for (int j = 1; j <= s; j++) {
            graph.get(i).add(k + j);
        }
    }
    HashSet<Integer> seen = new HashSet<>();
    List<Integer> queue = new ArrayList<>();
    queue.add(0);
    for (int head = 0; head < queue.size(); head++) {
        seen.add(queue.get(head));
        for (int v : graph.get(queue.get(head))) {
            if (!seen.contains(v)) queue.add(v);
        }
    }
    IO.println(queue.size());
    IO.println(seen.size());
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-bfs-1-chain-middle",
    prompt: {
      id: "Graph ini berupa rantai tidak berarah 0, 1, 2, dan seterusnya, dan BFS mulai dari tengahnya. Tulis output program.",
      en: "This graph is an undirected chain 0, 1, 2 and so on, and BFS starts in its middle. Write the output of the program.",
    },
    ...varying(
      [6, 2],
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
          code: `void main() {
    int n = ${n};
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        graph.add(new ArrayList<>());
    }
    for (int i = 1; i < n; i++) {
        graph.get(i - 1).add(i);
        graph.get(i).add(i - 1);
    }
    boolean[] seen = new boolean[n];
    seen[${s}] = true;
    List<Integer> queue = new ArrayList<>();
    queue.add(${s});
    for (int head = 0; head < queue.size(); head++) {
        for (int v : graph.get(queue.get(head))) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
    }
    IO.println(queue);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-bfs-1-waiting",
    prompt: {
      id: "Setelah memproses sebuah vertex, program mencetak vertex itu dan banyaknya vertex yang masih menunggu di queue. Tulis semua output program, satu baris per IO.println().",
      en: "After processing a vertex, the program prints it and the number of vertices still waiting in the queue. Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "queue.size() setelah poll() dan penambahan neighbor adalah banyaknya yang masih antre. Saat 1 diproses, 2 masih menunggu, lalu 3, 4, dan 5 bergabung di belakangnya. Karena itu angkanya naik menjadi 4.",
      en: "queue.size() after poll() and after adding the neighbors is the number still in line. When 1 is processed, 2 is still waiting, and 3, 4 and 5 join behind it. That is why the number rises to 4.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[][] graph = {{1, 2}, {3, 4, 5}, {6}, {}, {}, {}, {}};
    boolean[] seen = new boolean[7];
    seen[0] = true;
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    queue.add(0);
    while (!queue.isEmpty()) {
        int u = queue.poll();
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
        IO.println(u + " " + queue.size());
    }
}`,
    },
  },
  {
    ...base,
    id: "java-bfs-1-number-graph",
    prompt: {
      id: "Graph ini tidak disimpan: neighbor dari angka u adalah u + s lalu u * 2. Loop hanya memproses 4 vertex pertama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "This graph is not stored: the neighbors of a number u are u + s and then u * 2. The loop processes only the first 4 vertices. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    ...varying(
      [7],
      (int) => [int(2, 30)],
      ([s]) => ({
        explanation: {
          id: `Vertex bisa berupa angka apa saja, dan neighbornya dihitung saat diperlukan. Dari ${s}, kedua langkah sama-sama menghasilkan ${2 * s}, jadi ia masuk sekali. Dari ${3 * s}, angka ${4 * s} sudah ada di seen dan hanya ${6 * s} yang masuk.`,
          en: `A vertex can be any number, and its neighbors are worked out when needed. From ${s}, both moves give ${2 * s}, so it enters once. From ${3 * s}, the number ${4 * s} is already in seen and only ${6 * s} enters.`,
        },
        task: {
          type: "trace",
          code: `void main() {
    int s = ${s};
    HashSet<Integer> seen = new HashSet<>();
    seen.add(s);
    List<Integer> queue = new ArrayList<>();
    queue.add(s);
    for (int head = 0; head < 4; head++) {
        int u = queue.get(head);
        int[] moves = {u + s, u * 2};
        for (int v : moves) {
            if (!seen.contains(v)) {
                seen.add(v);
                queue.add(v);
            }
        }
        IO.println(u);
    }
}`,
          checkpoints: [
            { line: 16, visit: 2, variables: ["u", "queue"] },
            { line: 16, visit: 3, variables: ["u", "queue"] },
            { line: 16, visit: 4, variables: ["u", "queue"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-bfs-1-level-size",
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
      code: `void main() {
    int[][] graph = {{2, 1}, {3, 4}, {4}, {}, {5}, {}};
    boolean[] seen = new boolean[6];
    seen[0] = true;
    List<Integer> queue = new ArrayList<>();
    queue.add(0);
    int head = 0;
    while (head < queue.size()) {
        int size = queue.size() - head;
        for (int i = 0; i < size; i++) {
            for (int v : graph[queue.get(head)]) {
                if (!seen[v]) {
                    seen[v] = true;
                    queue.add(v);
                }
            }
            head++;
        }
        IO.println(size);
    }
}`,
      checkpoints: [
        { line: 19, visit: 1, variables: ["size", "head", "queue"] },
        { line: 19, visit: 2, variables: ["size", "head", "queue"] },
        { line: 19, visit: 3, variables: ["size", "head", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "java-bfs-1-stack-swap",
    prompt: {
      id: "Program ini mirip BFS, tetapi memakai ArrayDeque sebagai stack: push() menaruh di atas dan pop() mengambil yang teratas.",
      en: "This program looks like BFS, but uses an ArrayDeque as a stack: push() puts on top and pop() takes the top one.",
    },
    code: `void main() {
    int[][] graph = {{3, 1}, {4}, {}, {2}, {}};
    boolean[] seen = new boolean[5];
    seen[0] = true;
    ArrayDeque<Integer> todo = new ArrayDeque<>();
    todo.push(0);
    while (!todo.isEmpty()) {
        int u = todo.pop();
        IO.println(u);
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                todo.push(v);
            }
        }
    }
}`,
    choices: [
      {
        prompt: { id: "Urutan yang dicetak", en: "The order printed" },
        options: [
          { id: "0, 3, 1, 2, 4", en: "0, 3, 1, 2, 4" },
          { id: "0, 3, 2, 1, 4", en: "0, 3, 2, 1, 4" },
          { id: "0, 1, 4, 3, 2", en: "0, 1, 4, 3, 2" },
        ],
      },
    ],
    explanation: {
      id: "Dengan stack, yang terakhir ditemukan diproses lebih dulu. Setelah 0, vertex 1 diambil sebelum 3, lalu langsung turun ke 4. Urutannya tidak lagi level demi level, karena itu BFS harus memakai queue.",
      en: "With a stack, what was found last is processed first. After 0, vertex 1 is taken before 3, and then it goes straight down to 4. The order is no longer level by level, which is why BFS needs a queue.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "java-bfs-1-level-of",
    prompt: {
      id: "Graph ini berarah. BFS mulai dari vertex 0.",
      en: "This graph is directed. BFS starts at vertex 0.",
    },
    code: `int[][] graph = {
    {4, 2},  // 0
    {0},     // 1
    {1},     // 2
    {2},     // 3
    {3},     // 4
};

void main() {
}`,
    choices: [
      {
        prompt: { id: "Level vertex 1", en: "The level of vertex 1" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "1", en: "1" },
        ],
      },
      {
        prompt: { id: "Vertex di level 2", en: "The vertices on level 2" },
        options: [
          { id: "Hanya 3", en: "Only 3" },
          { id: "3 dan 2", en: "3 and 2" },
          { id: "3 dan 1", en: "3 and 1" },
        ],
      },
    ],
    explanation: {
      id: "Level adalah jumlah edge paling sedikit. Ada edge langsung 0 -> 2, jadi 2 di level 1 dan 1 di level 2, walaupun jalur 0, 4, 3, 2, 1 lebih panjang. Vertex 3 juga di level 2, lewat 4.",
      en: "A level is the fewest number of edges. There is a direct edge 0 -> 2, so 2 is on level 1 and 1 on level 2, although the route 0, 4, 3, 2, 1 is longer. Vertex 3 is on level 2 too, through 4.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "java-bfs-1-fix-start-mark",
    prompt: {
      id: "countReachable(graph, start) harus mengembalikan banyaknya vertex yang bisa dicapai dari start, termasuk start. Graph punya paling banyak 100 vertex dan boleh punya cycle. Kode ini salah, perbaiki.",
      en: "countReachable(graph, start) should return the number of vertices reachable from start, including start. The graph has at most 100 vertices and may have cycles. This code is wrong, fix it.",
    },
    starter: `int countReachable(int[][] graph, int start) {
    boolean[] seen = new boolean[graph.length];
    List<Integer> queue = new ArrayList<>();
    queue.add(start);
    for (int head = 0; head < queue.size(); head++) {
        for (int v : graph[queue.get(head)]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
    }
    return queue.size();
}`,
    solution: `int countReachable(int[][] graph, int start) {
    boolean[] seen = new boolean[graph.length];
    seen[start] = true;
    List<Integer> queue = new ArrayList<>();
    queue.add(start);
    for (int head = 0; head < queue.size(); head++) {
        for (int v : graph[queue.get(head)]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
    }
    return queue.size();
}`,
    explanation: {
      id: "start sudah ada di queue tetapi belum ditandai. Kalau ada jalan kembali ke start, ia masuk queue untuk kedua kalinya dan terhitung dua kali. Set seen[start] = true sejak awal.",
      en: "start is already in the queue but not marked. When some path leads back to it, it enters the queue a second time and is counted twice. Set seen[start] = true from the beginning.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countReachable(new int[][]{{1}, {0}}, 0)", expected: "2" },
        { call: "countReachable(new int[][]{{1}, {2}, {}}, 0)", expected: "3" },
        { call: "countReachable(new int[][]{{}}, 0)", expected: "1", hidden: true },
        { call: "countReachable(new int[][]{{0}}, 0)", expected: "1", hidden: true },
        { call: "countReachable(new int[][]{{1, 2}, {0, 2}, {0, 1}, {}}, 1)", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-bfs-1-nearest-target",
    prompt: {
      id: `${rules.id} Tulis nearestTarget(graph, start, targets) yang mengembalikan vertex pertama dalam urutan BFS dari start yang ada di targets. start sendiri juga dihitung. Jika tidak ada target yang bisa dicapai, kembalikan -1. Graph punya paling banyak 100 vertex.`,
      en: `${rules.en} Write nearestTarget(graph, start, targets), which returns the first vertex in BFS order from start that is in targets. start itself counts too. If no target can be reached, return -1. The graph has at most 100 vertices.`,
    },
    starter: `int nearestTarget(int[][] graph, int start, int[] targets) {
    return 0;
}`,
    solution: `int nearestTarget(int[][] graph, int start, int[] targets) {
    boolean[] seen = new boolean[graph.length];
    seen[start] = true;
    List<Integer> queue = new ArrayList<>();
    queue.add(start);
    for (int head = 0; head < queue.size(); head++) {
        int u = queue.get(head);
        for (int target : targets) {
            if (target == u) return u;
        }
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
    }
    return -1;
}`,
    explanation: {
      id: "BFS memproses vertex dari yang terdekat, jadi target pertama yang keluar dari queue adalah yang paling dekat. Urutan isi targets tidak menentukan apa-apa. Pencarian ke dalam bisa lebih dulu menemukan target yang jauh.",
      en: "BFS processes vertices from the nearest one, so the first target to leave the queue is a closest one. The order inside targets decides nothing. A depth first search could find a far target first.",
    },
    task: {
      type: "code",
      tests: [
        { call: "nearestTarget(new int[][]{{1, 2}, {3}, {}, {}}, 0, new int[]{3, 2})", expected: "2" },
        { call: "nearestTarget(new int[][]{{1}, {}, {0}}, 0, new int[]{2})", expected: "-1" },
        { call: "nearestTarget(new int[][]{{1}, {0}}, 0, new int[]{0})", expected: "0", hidden: true },
        { call: "nearestTarget(new int[][]{{2, 1}, {}, {}}, 0, new int[]{1, 2})", expected: "2", hidden: true },
        { call: "nearestTarget(new int[][]{{1}, {2}, {3}, {}}, 0, new int[]{})", expected: "-1", hidden: true },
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
          id: "BFS memakai queue, sehingga yang ditemukan lebih dulu juga diproses lebih dulu. Di Java pakai `ArrayDeque`: `add` menambah di belakang dan `poll` mengambil dari depan. `remove(0)` pada `ArrayList` lambat karena semua elemen harus digeser.\n\nGraph boleh punya cycle, jadi kita butuh array `boolean[] seen`, yang awalnya berisi `false` semua. Tandai vertex saat ia masuk queue. Kalau ditandai saat keluar, vertex yang sama bisa mengantre dua kali.",
          en: "BFS uses a queue, so what is found first is also processed first. In Java use `ArrayDeque`: `add` adds at the back and `poll` takes from the front. `remove(0)` on an `ArrayList` is slow because every element has to shift.\n\nA graph may have cycles, so we need a `boolean[] seen` array, which starts out all `false`. Mark a vertex when it enters the queue. If it is marked when it leaves, the same vertex can queue up twice.",
        },
      },
      {
        title: { id: "Trace satu graph", en: "Tracing one graph" },
        body: {
          id: "Mulai dari 0, queue berisi 0. Memproses 0 menambahkan 1 dan 2. Memproses 1 menambahkan 3.\n\nLalu giliran 2. Neighbornya 3 sudah ditandai, jadi dilewati. Memproses 3 tidak menambah apa pun. Saat queue kosong, loop selesai dan program mencetak urutannya: 0, 1, 2, 3.",
          en: "Starting at 0, the queue holds 0. Processing 0 adds 1 and 2. Processing 1 adds 3.\n\nThen it is the turn of 2. Its neighbor 3 is already marked, so it is skipped. Processing 3 adds nothing. When the queue is empty, the loop ends and the program prints the order: 0, 1, 2, 3.",
        },
        code: `void main() {
    int[][] graph = {{1, 2}, {3}, {3}, {}};
    boolean[] seen = new boolean[4];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    List<Integer> order = new ArrayList<>();
    seen[0] = true;
    queue.add(0);
    while (!queue.isEmpty()) {
        int u = queue.poll();
        order.add(u);
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                queue.add(v);
            }
        }
    }
    IO.println(order);
}`,
      },
      {
        title: { id: "Biaya", en: "Cost" },
        body: {
          id: "Setiap vertex yang tercapai masuk queue paling banyak sekali, dan daftar neighbornya dibaca sekali. Waktunya O(V + E), dengan V jumlah vertex dan E jumlah edge. Memori tambahan untuk queue dan `seen` adalah O(V). Membaca `seen[v]` butuh O(1), sedangkan `contains` pada list harus memeriksa satu per satu.",
          en: "Every reached vertex enters the queue at most once, and its neighbor list is read once. The time is O(V + E), with V vertices and E edges. The extra memory for the queue and `seen` is O(V). Reading `seen[v]` takes O(1), while `contains` on a list checks one item at a time.",
        },
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Lupa menandai vertex awal. Menandai terlalu lambat. Memakai `pollLast()` sebagai ganti `poll()`, yang mengubah queue menjadi stack, sehingga urutannya tidak lagi level demi level. Mengira BFS mencapai semua vertex, padahal hanya yang terhubung dari titik awal. Ingat juga bahwa urutan neighbor menentukan urutan di dalam satu level.\n\nCara berlatih yang baik adalah menulis dua hal di setiap langkah: isi `queue` dan isi `seen`. Dengan begitu terlihat mana yang sudah diproses dan mana yang masih menunggu.\n\nUji kodemu dengan graph berisi satu vertex, graph dengan cycle, dan graph yang punya bagian terpisah. Ketiganya cepat menunjukkan kesalahan pada catatan visited. Kalau sebuah vertex muncul dua kali di hasil, periksa kapan kamu menandainya.",
          en: "Forgetting to mark the start vertex. Marking too late. Using `pollLast()` instead of `poll()`, which turns the queue into a stack, so the order is no longer level by level. Assuming BFS reaches every vertex, while it reaches only those connected from the start. Remember too that neighbor order decides the order inside a level.\n\nA good way to practice is to write two things at every step: the contents of `queue` and of `seen`. That shows what has been processed and what is still waiting.\n\nTest your code with a graph of one vertex, a graph with a cycle and a graph with a separate part. These three quickly expose mistakes in the visited record. If a vertex shows up twice in the result, check when you mark it.",
        },
      },
    ],
  },
  questions,
};

import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dfs-1" };

const questions: Question[] = [
  {
    ...base,
    id: "java-dfs-1-enter-leave",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "visit masuk ke neighbor pertama sampai habis sebelum mencoba neighbor berikutnya. Jadi 0, 3, 1 dimasuki, lalu 1 dan 3 selesai, baru 2. Saat di 2, seen[1] sudah true.",
      en: "visit goes all the way into the first neighbor before trying the next one. So 0, 3 and 1 are entered, then 1 and 3 finish, and only then comes 2. At 2, seen[1] is already true.",
    },
    task: {
      type: "output",
      code: `void visit(int[][] graph, boolean[] seen, int u) {
    seen[u] = true;
    IO.println("in " + u);
    for (int v : graph[u]) {
        if (!seen[v]) visit(graph, seen, v);
    }
    IO.println("out " + u);
}

void main() {
    int[][] graph = {{3, 2}, {}, {1}, {1}};
    visit(graph, new boolean[4], 0);
}`,
    },
  },
  {
    ...base,
    id: "java-dfs-1-vs-bfs",
    prompt: {
      id: "Kedua pencarian mulai dari 0 dan memeriksa neighbor sesuai urutan daftar. DFS di sini versi rekursif, yang mencatat vertex saat pertama dimasuki.",
      en: "Both searches start at 0 and check neighbors in list order. DFS here is the recursive one, which records a vertex when it is first entered.",
    },
    code: `int[][] graph = {
    {3, 1},     // 0
    {0},        // 1
    {3},        // 2
    {0, 2, 4},  // 3
    {3},        // 4
};

void main() {
}`,
    choices: [
      {
        prompt: { id: "Urutan DFS", en: "DFS order" },
        options: [
          { id: "0, 3, 1, 2, 4", en: "0, 3, 1, 2, 4" },
          { id: "0, 3, 2, 4, 1", en: "0, 3, 2, 4, 1" },
          { id: "0, 1, 3, 4, 2", en: "0, 1, 3, 4, 2" },
        ],
      },
      {
        prompt: { id: "Vertex ketiga pada BFS", en: "Third vertex in BFS" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "1", en: "1" },
        ],
      },
    ],
    explanation: {
      id: "DFS menyelesaikan seluruh cabang 3, termasuk 2 dan 4, sebelum kembali ke 1. BFS memproses semua neighbor 0 dulu, yaitu 3 lalu 1, jadi vertex ketiganya 1.",
      en: "DFS finishes the whole branch of 3, including 2 and 4, before going back to 1. BFS handles all neighbors of 0 first, 3 and then 1, so its third vertex is 1.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "java-dfs-1-reachable",
    prompt: {
      id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex, boleh punya cycle. Tulis reachable(graph, start, goal) yang mengembalikan true jika ada jalur dari start ke goal. Vertex selalu bisa mencapai dirinya sendiri. Kedua vertex selalu ada.",
      en: "graph is a directed adjacency list with at most 100 vertices and may have cycles. Write reachable(graph, start, goal), which returns true when there is a path from start to goal. A vertex can always reach itself. Both vertices always exist.",
    },
    starter: `boolean reachable(int[][] graph, int start, int goal) {
    return false;
}`,
    solution: `boolean search(int[][] graph, boolean[] seen, int u, int goal) {
    if (u == goal) return true;
    seen[u] = true;
    for (int v : graph[u]) {
        if (!seen[v] && search(graph, seen, v, goal)) return true;
    }
    return false;
}

boolean reachable(int[][] graph, int start, int goal) {
    return search(graph, new boolean[graph.length], start, goal);
}`,
    explanation: {
      id: "seen mencegah pencarian berputar pada cycle. Hasil true harus diteruskan ke pemanggil. Kesalahan yang sering terjadi adalah memanggil pencarian untuk neighbor lalu membuang hasilnya.",
      en: "seen stops the search from going round a cycle. A true result has to be passed back to the caller. A common mistake is to call the search for a neighbor and throw its result away.",
    },
    task: {
      type: "code",
      tests: [
        { call: "reachable(new int[][]{{1}, {2}, {0}, {}}, 0, 2)", expected: "true" },
        { call: "reachable(new int[][]{{1}, {2}, {0}, {}}, 0, 3)", expected: "false" },
        { call: "reachable(new int[][]{{}}, 0, 0)", expected: "true", hidden: true },
        { call: "reachable(new int[][]{{1}, {}}, 1, 0)", expected: "false", hidden: true },
        { call: "reachable(new int[][]{{1, 2}, {0}, {3}, {}}, 0, 3)", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dfs-1-stack-trace",
    prompt: {
      id: "DFS ini memakai stack sendiri dari ArrayDeque. push() menaruh di atas dan pop() mengambil yang teratas. Stack ditulis dari yang teratas, misalnya [1, 2]. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This DFS keeps its own stack in an ArrayDeque. push() puts on top and pop() takes the top one. The stack is written from the top, for example [1, 2]. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Neighbor 3 didorong sebelum 1, jadi 1 berada di atas dan keluar lebih dulu. Karena itu urutannya 0, 1, 2, 3, berbeda dari versi rekursif yang masuk ke 3 lebih dulu. Vertex baru ditandai saat keluar dari stack.",
      en: "Neighbor 3 is pushed before 1, so 1 is on top and comes out first. That is why the order is 0, 1, 2, 3, unlike the recursive version, which enters 3 first. A vertex is marked only when it leaves the stack.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] graph = {{3, 1}, {2}, {}, {}};
    boolean[] seen = new boolean[4];
    List<Integer> order = new ArrayList<>();
    ArrayDeque<Integer> stack = new ArrayDeque<>();
    stack.push(0);
    while (!stack.isEmpty()) {
        int u = stack.pop();
        if (seen[u]) continue;
        seen[u] = true;
        for (int v : graph[u]) stack.push(v);
        order.add(u);
    }
    IO.println(order);
}`,
      checkpoints: [
        { line: 12, visit: 1, variables: ["u", "stack", "order"] },
        { line: 12, visit: 2, variables: ["u", "stack", "order"] },
        { line: 12, visit: 3, variables: ["u", "stack", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "java-dfs-1-chain-cost",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 10, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once, for n ≥ 1. How many are there for n = 10, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "IO.println untuk visit berjalan sekali untuk tiap dari n vertex. IO.println untuk edge berjalan sekali untuk tiap dari n - 1 edge berarah. Totalnya 2n - 1, atau 19 untuk n = 10.",
      en: "The IO.println for a visit runs once for each of the n vertices. The IO.println for an edge runs once for each of the n - 1 directed edges. The total is 2n - 1, or 19 for n = 10.",
    },
    task: {
      type: "complexity",
      code: `void visit(List<List<Integer>> graph, boolean[] seen, int u) {
    seen[u] = true;
    IO.println("visit " + u);
    for (int v : graph.get(u)) {
        IO.println("edge " + u + " " + v);
        if (!seen[v]) visit(graph, seen, v);
    }
}

void work(int n) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        graph.add(new ArrayList<>());
    }
    for (int i = 0; i < n - 1; i++) {
        graph.get(i).add(i + 1);
    }
    visit(graph, new boolean[n], 0);
}`,
      call: "work(n)",
      n: 10,
      formula: "2n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "java-dfs-1-order",
    prompt: {
      id: "graph adalah adjacency list dengan paling banyak 100 vertex, boleh punya cycle. Tulis dfsOrder(graph, start) dengan DFS rekursif: catat vertex saat pertama dimasuki, lalu periksa neighbornya sesuai urutan daftar. Kembalikan list berisi hanya vertex yang bisa dicapai. start selalu ada.",
      en: "graph is an adjacency list with at most 100 vertices and may have cycles. Write dfsOrder(graph, start) with recursive DFS: record a vertex when it is first entered, then check its neighbors in list order. Return a list of only the reachable vertices. start always exists.",
    },
    starter: `List<Integer> dfsOrder(int[][] graph, int start) {
    return new ArrayList<>();
}`,
    solution: `void enter(int[][] graph, boolean[] seen, List<Integer> order, int u) {
    seen[u] = true;
    order.add(u);
    for (int v : graph[u]) {
        if (!seen[v]) enter(graph, seen, order, v);
    }
}

List<Integer> dfsOrder(int[][] graph, int start) {
    List<Integer> order = new ArrayList<>();
    enter(graph, new boolean[graph.length], order, start);
    return order;
}`,
    explanation: {
      id: "seen dan order dibagi oleh semua panggilan, karena yang dikirim adalah referensi ke array dan list yang sama. Kalau seen dibuat baru di tiap panggilan, cycle membuat rekursi terus berjalan sampai StackOverflowError. Pemeriksaan seen dilakukan tepat sebelum masuk, karena cabang sebelumnya mungkin sudah mengunjungi vertex itu.",
      en: "seen and order are shared by all calls, because what is passed is a reference to the same array and list. If each call made a new seen, a cycle would keep the recursion going until a StackOverflowError. The check happens right before entering, because an earlier branch may have visited that vertex already.",
    },
    task: {
      type: "code",
      tests: [
        { call: "dfsOrder(new int[][]{{1, 3}, {2}, {}, {}}, 0)", expected: "List.of(0, 1, 2, 3)" },
        { call: "dfsOrder(new int[][]{{1}, {2}, {0}}, 2)", expected: "List.of(2, 0, 1)" },
        { call: "dfsOrder(new int[][]{{}}, 0)", expected: "List.of(0)", hidden: true },
        { call: "dfsOrder(new int[][]{{1, 2}, {2}, {}, {0}}, 0)", expected: "List.of(0, 1, 2)", hidden: true },
        { call: "dfsOrder(new int[][]{{2, 1}, {0, 3}, {0, 1}, {1}}, 0)", expected: "List.of(0, 2, 1, 3)", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dfs-1-return-sum",
    prompt: { id: "total(u) menjumlahkan nilai u dan semua vertex yang dijelajahi dari u. Tulis semua output program, satu baris per IO.println().", en: "total(u) adds up the value of u and of every vertex explored from u. Write everything the program prints, one line per IO.println()." },
    ...varying(
      [5, 2, 7, 4],
      (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Baris dicetak saat sebuah panggilan selesai, jadi vertex terdalam muncul lebih dulu: 2, lalu 1, lalu 3, dan 0 paling akhir. Angka di vertex 1 adalah ${b} + ${c} = ${b + c}, dan di vertex 0 seluruh jumlah, ${a + b + c + d}.`,
          en: `A line is printed when a call finishes, so the deepest vertex comes first: 2, then 1, then 3, and 0 last. The number at vertex 1 is ${b} + ${c} = ${b + c}, and at vertex 0 the whole total, ${a + b + c + d}.`,
        },
        task: {
          type: "output",
          code: `int total(int[][] graph, int[] value, boolean[] seen, int u) {
    seen[u] = true;
    int sum = value[u];
    for (int v : graph[u]) {
        if (!seen[v]) sum += total(graph, value, seen, v);
    }
    IO.println(u + " " + sum);
    return sum;
}

void main() {
    int[][] graph = {{1, 3}, {2}, {}, {}};
    int[] value = {${a}, ${b}, ${c}, ${d}};
    total(graph, value, new boolean[4], 0);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-dfs-1-path-stack",
    prompt: { id: "path menyimpan jalur dari vertex 0 ke vertex yang sedang dikunjungi. Tulis semua output program, satu baris per IO.println().", en: "path holds the route from vertex 0 to the vertex being visited. Write everything the program prints, one line per IO.println()." },
    ...varying(
      [3, 4, 6],
      (int) => {
        const x = int(3, 6);
        return [int(0, 3), x, 3 + ((x - 3 + int(1, 3)) % 4)];
      },
      ([pick, x, y]) => {
        const goal = [1, 2, x, y][pick];
        const route = ["0, 1", "0, 2", `0, 1, ${x}`, `0, 2, ${y}`][pick];
        return {
        explanation: {
          id: `Vertex masuk ke path saat panggilan mulai dan keluar lagi saat panggilan selesai, jadi path hanya berisi jalur aktif, bukan semua yang sudah dikunjungi. Tujuan ${goal} dicapai lewat jalur ${route}. Di akhir semua sudah keluar, jadi panjangnya 0.`,
          en: `A vertex enters path when its call starts and leaves when the call ends, so path holds only the active route, not everything visited. The goal ${goal} is reached along ${route}. At the end everything has left, so the length is 0.`,
        },
        task: {
          type: "output",
          code: `void visit(int[][] graph, boolean[] seen, List<Integer> path, int u, int goal) {
    seen[u] = true;
    path.add(u);
    if (u == goal) IO.println(path);
    for (int v : graph[u]) {
        if (!seen[v]) visit(graph, seen, path, v, goal);
    }
    path.remove(path.size() - 1);
}

void main() {
    int[][] graph = {{1, 2}, {${x}}, {${y}}, {}, {}, {}, {}};
    List<Integer> path = new ArrayList<>();
    visit(graph, new boolean[7], path, 0, ${goal});
    IO.println(path.size());
}`,
        },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-dfs-1-unreached",
    prompt: { id: "Tulis semua output program, satu baris per IO.println().", en: "Write everything the program prints, one line per IO.println()." },
    explanation: { id: "DFS pertama hanya mencapai 0 dan 4. DFS kedua mulai dari 3 dan menandai 3, 2, lalu 1. seen dipakai bersama, jadi tanda dari pencarian pertama tetap ada di baris output kedua.", en: "The first DFS reaches only 0 and 4. The second starts at 3 and marks 3, 2 and then 1. seen is shared, so the marks of the first search remain in the second output line." },
    task: {
      type: "output",
      code: `void visit(int[][] graph, boolean[] seen, int u) {
    seen[u] = true;
    for (int v : graph[u]) {
        if (!seen[v]) visit(graph, seen, v);
    }
}

void main() {
    int[][] graph = {{4}, {2}, {1, 3}, {2}, {0}};
    boolean[] seen = new boolean[5];
    visit(graph, seen, 0);
    IO.println(Arrays.toString(seen));
    visit(graph, seen, 3);
    IO.println(Arrays.toString(seen));
}`,
    },
  },
  {
    ...base,
    id: "java-dfs-1-mark-on-push",
    prompt: { id: "Versi stack ini menandai vertex saat ia didorong, bukan saat diambil. Elemen terakhir diambil lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].", en: "This stack version marks a vertex when it is pushed, not when it is taken. The last element is taken first. Fill in the variables right after the given line has run. Write a list like [1, 2]." },
    explanation: { id: "Karena tanda diberikan saat didorong, setiap vertex hanya sekali ada di stack. Akibatnya, vertex yang sudah menunggu di stack tidak didorong lagi walaupun ditemukan lewat jalur yang lebih dalam, sehingga urutannya bukan urutan DFS rekursif.", en: "Because the mark is given on push, every vertex sits in the stack only once. As a result, a vertex already waiting is not pushed again even when a deeper route finds it, so the order is not the recursive DFS order." },
    task: {
      type: "trace",
      code: `void main() {
    int[][] graph = {{3, 1}, {3, 2}, {}, {4}, {}};
    boolean[] seen = new boolean[5];
    seen[0] = true;
    List<Integer> stack = new ArrayList<>();
    stack.add(0);
    List<Integer> order = new ArrayList<>();
    while (!stack.isEmpty()) {
        int u = stack.remove(stack.size() - 1);
        order.add(u);
        for (int v : graph[u]) {
            if (!seen[v]) {
                seen[v] = true;
                stack.add(v);
            }
        }
    }
    IO.println(order);
}`,
      checkpoints: [
        { line: 10, visit: 2, variables: ["u", "stack", "order"] },
        { line: 10, visit: 3, variables: ["u", "stack", "order"] },
        { line: 10, visit: 4, variables: ["u", "stack", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "java-dfs-1-no-seen",
    prompt: { id: "visit di sini tidak punya seen.", en: "This visit has no seen." },
    code: `int[][] a = {{1, 2}, {3}, {3}, {}};
int[][] b = {{1}, {2}, {0}};

int visit(int[][] graph, int u) {
    int count = 1;
    for (int v : graph[u]) count += visit(graph, v);
    return count;
}

void main() {
}`,
    choices: [
      {
        prompt: { id: "Hasil visit(a, 0)", en: "Result of visit(a, 0)" },
        options: [
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "StackOverflowError", en: "StackOverflowError" },
        ],
      },
      {
        prompt: { id: "Yang terjadi pada visit(b, 0)", en: "What happens in visit(b, 0)" },
        options: [
          { id: "Mengembalikan 3", en: "Returns 3" },
          { id: "Rekursi terlalu dalam sampai StackOverflowError", en: "The recursion goes too deep until StackOverflowError" },
          { id: "Mengembalikan 4", en: "Returns 4" },
        ],
      },
    ],
    explanation: { id: "Di a tidak ada cycle, jadi rekursi berhenti, tetapi vertex 3 dihitung dua kali: lewat 1 dan lewat 2. Hasilnya 5, bukan 4. Di b ada cycle 0, 1, 2, sehingga panggilan tidak pernah habis. seen mencegah kedua masalah.", en: "a has no cycle, so the recursion ends, but vertex 3 is counted twice: through 1 and through 2. The result is 5, not 4. b has the cycle 0, 1, 2, so the calls never run out. seen prevents both problems." },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "java-dfs-1-stack-order",
    prompt: { id: "Kamu ingin DFS dengan stack sendiri mencetak urutan yang sama dengan DFS rekursif. Versi stack mengambil elemen terakhir, menandai vertex saat diambil, lalu mendorong neighbornya.", en: "You want a DFS with its own stack to give the same order as the recursive DFS. The stack version takes the last element, marks a vertex when it is taken, then pushes its neighbors." },
    code: `int[][] graph = {{1, 2, 3}, {}, {}, {4}, {}};

void main() {
}`,
    choices: [
      {
        prompt: { id: "Urutan versi stack jika neighbor didorong sesuai urutan daftar", en: "Order of the stack version when neighbors are pushed in list order" },
        options: [
          { id: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" },
          { id: "0, 3, 4, 2, 1", en: "0, 3, 4, 2, 1" },
          { id: "0, 3, 2, 1, 4", en: "0, 3, 2, 1, 4" },
        ],
      },
      {
        prompt: { id: "Supaya sama dengan versi rekursif, neighbor harus...", en: "To match the recursive version, neighbors must be..." },
        options: [
          { id: "diambil dari depan stack", en: "taken from the front of the stack" },
          { id: "didorong dalam urutan terbalik", en: "pushed in reverse order" },
          { id: "ditandai saat didorong", en: "marked when pushed" },
        ],
      },
    ],
    explanation: { id: "Versi stack mengambil neighbor terakhir lebih dulu, hasilnya 0, 3, 4, 2, 1. Versi rekursif menghasilkan 0, 1, 2, 3, 4. Dengan mendorong neighbor dari belakang daftar, neighbor pertama berada di atas stack. Mengambil dari depan mengubahnya menjadi queue, yaitu BFS.", en: "The stack version takes the last neighbor first, giving 0, 3, 4, 2, 1. The recursive version gives 0, 1, 2, 3, 4. Pushing the neighbors from the end of the list leaves the first neighbor on top. Taking from the front would turn it into a queue, which is BFS." },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "java-dfs-1-fix-dead-end",
    prompt: { id: "pathLength(graph, start, goal) harus mengembalikan banyaknya edge pada jalur yang ditemukan DFS rekursif dari start ke goal, dengan neighbor diperiksa sesuai urutan daftar. Jika goal tidak bisa dicapai, hasilnya -1. Graph punya paling banyak 100 vertex. Kode ini salah, perbaiki.", en: "pathLength(graph, start, goal) should return the number of edges on the path a recursive DFS finds from start to goal, with neighbors checked in list order. If goal cannot be reached, the result is -1. The graph has at most 100 vertices. This code is wrong, fix it." },
    starter: `int depth(int[][] graph, boolean[] seen, int u, int goal, int steps) {
    if (u == goal) return steps;
    seen[u] = true;
    for (int v : graph[u]) {
        if (!seen[v]) {
            return depth(graph, seen, v, goal, steps + 1);
        }
    }
    return -1;
}

int pathLength(int[][] graph, int start, int goal) {
    return depth(graph, new boolean[graph.length], start, goal, 0);
}`,
    solution: `int depth(int[][] graph, boolean[] seen, int u, int goal, int steps) {
    if (u == goal) return steps;
    seen[u] = true;
    for (int v : graph[u]) {
        if (!seen[v]) {
            int found = depth(graph, seen, v, goal, steps + 1);
            if (found != -1) return found;
        }
    }
    return -1;
}

int pathLength(int[][] graph, int start, int goal) {
    return depth(graph, new boolean[graph.length], start, goal, 0);
}`,
    explanation: { id: "return langsung dari neighbor pertama membuat neighbor lain tidak pernah dicoba. Kalau cabang itu buntu dan memberi -1, lanjutkan loop. Kembalikan hasil hanya jika tujuan memang ditemukan.", en: "Returning straight from the first neighbor means the others are never tried. When that branch is a dead end and gives -1, keep looping. Return the result only when the goal was really found." },
    task: {
      type: "code",
      tests: [
        { call: "pathLength(new int[][]{{1, 2}, {}, {3}, {}}, 0, 3)", expected: "2" },
        { call: "pathLength(new int[][]{{1}, {2}, {}}, 0, 2)", expected: "2" },
        { call: "pathLength(new int[][]{{}}, 0, 0)", expected: "0", hidden: true },
        { call: "pathLength(new int[][]{{1}, {}, {}}, 0, 2)", expected: "-1", hidden: true },
        { call: "pathLength(new int[][]{{1, 2}, {3}, {4}, {}, {}}, 0, 4)", expected: "2", hidden: true },
        { call: "pathLength(new int[][]{{1, 2}, {2}, {}}, 0, 2)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dfs-1-finish-order",
    prompt: { id: "graph adalah adjacency list dengan paling banyak 100 vertex, boleh punya cycle. Tulis finishOrder(graph, start) yang menjalankan DFS rekursif dengan neighbor sesuai urutan daftar, dan mencatat vertex saat panggilannya selesai, yaitu setelah semua neighbornya dijelajahi. Kembalikan catatan itu, hanya berisi vertex yang bisa dicapai dari start.", en: "graph is an adjacency list with at most 100 vertices and may have cycles. Write finishOrder(graph, start), which runs a recursive DFS with neighbors in list order and records a vertex when its call finishes, after all its neighbors are explored. Return that record, with only the vertices reachable from start." },
    starter: `List<Integer> finishOrder(int[][] graph, int start) {
    return new ArrayList<>();
}`,
    solution: `void collect(int[][] graph, boolean[] seen, List<Integer> order, int u) {
    seen[u] = true;
    for (int v : graph[u]) {
        if (!seen[v]) collect(graph, seen, order, v);
    }
    order.add(u);
}

List<Integer> finishOrder(int[][] graph, int start) {
    List<Integer> order = new ArrayList<>();
    collect(graph, new boolean[graph.length], order, start);
    return order;
}`,
    explanation: { id: "Catat u setelah loop neighbor, bukan sebelumnya. Vertex terdalam selesai lebih dulu dan start selalu terakhir. Membalik urutan masuk tidak memberi hasil yang sama pada graph bercabang.", en: "Record u after the neighbor loop, not before it. The deepest vertex finishes first and start is always last. Reversing the entry order does not give the same result on a graph with branches." },
    task: {
      type: "code",
      tests: [
        { call: "finishOrder(new int[][]{{1, 2}, {3}, {}, {}}, 0)", expected: "List.of(3, 1, 2, 0)" },
        { call: "finishOrder(new int[][]{{1}, {2}, {0}}, 0)", expected: "List.of(2, 1, 0)" },
        { call: "finishOrder(new int[][]{{}}, 0)", expected: "List.of(0)", hidden: true },
        { call: "finishOrder(new int[][]{{1}, {0}, {0}}, 1)", expected: "List.of(0, 1)", hidden: true },
        { call: "finishOrder(new int[][]{{2, 1}, {3}, {3}, {}}, 0)", expected: "List.of(3, 2, 1, 0)", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dfs-1-depth-trace",
    prompt: { id: "d adalah banyaknya edge dari vertex 0 pada jalur DFS. depth[v] bernilai -1 selama v belum dikunjungi. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].", en: "d is the number of edges from vertex 0 along the DFS path. depth[v] is -1 while v has not been visited. Fill in the variables right after the given line has run. Write a list like [1, 2]." },
    ...varying(
      [3, 1, 4, 2],
      (int) => {
        const nodes = [1, 2, 3, 4];
        return Array.from({ length: 4 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c, d]) => ({
        explanation: {
          id: `Vertex dimasuki dengan urutan 0, ${a}, ${b}, ${c}, ${d}. Kedalaman naik 1 setiap turun satu panggilan, dan saat kembali ke cabang lain d memakai nilai milik pemanggil. Karena itu ${c} berada di kedalaman 2 seperti ${b}, dan ${d} mulai lagi dari 1.`,
          en: `The vertices are entered in the order 0, ${a}, ${b}, ${c}, ${d}. The depth grows by 1 with each call, and on returning to another branch d uses the value of the caller. So ${c} is at depth 2 like ${b}, and ${d} starts again at 1.`,
        },
        task: {
          type: "trace",
          code: `void visit(List<List<Integer>> graph, int[] depth, int u, int d) {
    depth[u] = d;
    for (int v : graph.get(u)) {
        if (depth[v] == -1) visit(graph, depth, v, d + 1);
    }
}

void main() {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < 5; i++) {
        graph.add(new ArrayList<>());
    }
    graph.get(0).add(${a});
    graph.get(0).add(${d});
    graph.get(${a}).add(${b});
    graph.get(${a}).add(${c});
    int[] depth = {-1, -1, -1, -1, -1};
    visit(graph, depth, 0, 0);
    IO.println(Arrays.toString(depth));
}`,
          checkpoints: [
            { line: 2, visit: 3, variables: ["u", "d", "depth"] },
            { line: 2, visit: 4, variables: ["u", "d", "depth"] },
            { line: 2, visit: 5, variables: ["u", "d", "depth"] },
          ],
        },
      }),
    ),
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
          id: "Rekursi cocok untuk DFS, karena call stack berperan sebagai tali. Setiap panggilan menandai vertexnya di array `seen`, lalu memanggil dirinya untuk setiap neighbor yang belum ditandai.\n\nDi program ini urutan masuknya 0, 1, 3, 2. Setelah 3 tidak punya neighbor, panggilannya selesai, lalu panggilan 1 selesai. Baru panggilan 0 melanjutkan loop ke neighbor 2. Vertex 2 melihat 3, tetapi 3 sudah ditandai.",
          en: "Recursion fits DFS, because the call stack plays the role of the string. Each call marks its vertex in the `seen` array, then calls itself for every neighbor not marked yet.\n\nIn this program the order of entry is 0, 1, 3, 2. Since 3 has no neighbors, its call ends, then the call for 1 ends. Only then does the call for 0 move on to neighbor 2. Vertex 2 sees 3, but 3 is already marked.",
        },
        code: `void visit(int[][] graph, boolean[] seen, int u) {
    seen[u] = true;
    IO.println(u);
    for (int v : graph[u]) {
        if (!seen[v]) visit(graph, seen, v);
    }
}

void main() {
    int[][] graph = {{1, 2}, {3}, {3}, {}};
    visit(graph, new boolean[4], 0);
}`,
      },
      {
        title: { id: "DFS dengan stack sendiri", en: "DFS with your own stack" },
        body: {
          id: "Rekursi yang terlalu dalam membuat `StackOverflowError`. Untuk graph yang sangat panjang, pakai `ArrayDeque` sebagai stack: ambil dengan `pop()`, lewati yang sudah ditandai, tandai, lalu `push()` semua neighbornya.\n\nKarena yang terakhir masuk keluar pertama, neighbor terakhir diproses lebih dulu. Urutannya bisa berbeda dari versi rekursif, dan keduanya tetap DFS yang sah.",
          en: "Recursion that goes too deep causes a `StackOverflowError`. For a very long graph, use an `ArrayDeque` as a stack: take with `pop()`, skip what is marked, mark it, then `push()` all its neighbors.\n\nSince the last one in comes out first, the last neighbor is processed first. The order can differ from the recursive version, and both are still valid DFS.",
        },
      },
      {
        title: { id: "Biaya dan kegunaan", en: "Cost and uses" },
        body: {
          id: "Setiap vertex ditandai sekali dan setiap daftar neighbor dibaca sekali, jadi waktunya O(V + E). Memorinya O(V) untuk `seen` dan call stack. Versi dengan stack sendiri bisa menyimpan sampai sebanyak edge.\n\nDFS cocok untuk menjawab apakah tujuan bisa dicapai. Jalur yang ditemukannya tidak dijamin terpendek. Untuk langkah paling sedikit, pakai BFS.",
          en: "Every vertex is marked once and every neighbor list is read once, so the time is O(V + E). The memory is O(V) for `seen` and the call stack. The version with its own stack can hold as many entries as there are edges.\n\nDFS is good for answering whether a goal can be reached. The path it finds is not promised to be the shortest. For the fewest steps, use BFS.",
        },
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Lupa `seen`, sehingga cycle membuat rekursi berakhir dengan `StackOverflowError`. Membuat `seen` baru di setiap panggilan. Menyimpan `seen` sebagai field dan lupa membuatnya ulang sebelum pencarian berikutnya. Tidak meneruskan hasil `return` dari panggilan rekursif. Mengira DFS dari satu titik mencapai seluruh graph.\n\nUntuk melacak DFS rekursif, tulis call stack seperti tumpukan kartu. Setiap panggilan menambah satu kartu berisi vertex dan posisi loop-nya. Saat loop habis, kartu teratas diambil dan kartu di bawahnya melanjutkan dari posisi yang tersimpan.\n\nPerhatikan juga kapan hasil dicatat. Mencatat saat masuk dan mencatat saat keluar menghasilkan urutan yang berbeda. Tentukan mana yang diminta soal sebelum menulis kode. Lalu cek hasilnya dengan graph kecil yang punya cycle.",
          en: "Forgetting `seen`, so a cycle makes the recursion end with a `StackOverflowError`. Creating a new `seen` in every call. Keeping `seen` as a field and forgetting to create it again before the next search. Not passing on the `return` value of a recursive call. Assuming a DFS from one point reaches the whole graph.\n\nTo trace a recursive DFS, write the call stack like a pile of cards. Each call adds one card holding the vertex and its loop position. When the loop is done, the top card is removed and the card below continues from its saved position.\n\nAlso watch when a result is recorded. Recording on entry and recording on exit give different orders. Decide which one the task asks for before you write code. Then check the result on a small graph with a cycle.",
        },
      },
    ],
  },
  questions,
};

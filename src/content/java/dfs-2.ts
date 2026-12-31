import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "dfs-2" };

const questions: Question[] = [
  {
    ...base,
    id: "java-dfs-2-components-output",
    prompt: {
      id: "Graph ini tidak berarah. Tulis semua output program, satu baris per IO.println().",
      en: "This graph is undirected. Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Loop luar hanya memulai DFS dari vertex yang belum dikunjungi, dan setiap awal baru adalah satu component. Component-nya adalah {0, 4, 5}, {1, 3}, dan {2}. Vertex tanpa edge tetap dihitung.",
      en: "The outer loop starts a DFS only from a vertex not visited yet, and every new start is one component. The components are {0, 4, 5}, {1, 3} and {2}. A vertex without edges still counts.",
    },
    task: {
      type: "output",
      code: `int size(int[][] graph, boolean[] seen, int u) {
    seen[u] = true;
    int total = 1;
    for (int v : graph[u]) {
        if (!seen[v]) total += size(graph, seen, v);
    }
    return total;
}

void main() {
    int[][] graph = {{4}, {3}, {}, {1}, {0, 5}, {4}};
    boolean[] seen = new boolean[6];
    int count = 0;
    for (int u = 0; u < graph.length; u++) {
        if (!seen[u]) {
            count++;
            IO.println(u + ": " + size(graph, seen, u));
        }
    }
    IO.println(count);
}`,
    },
  },
  {
    ...base,
    id: "java-dfs-2-parent",
    prompt: {
      id: "Graph tidak berarah ini punya dua edge: 0-1 dan 0-2. main memanggil hasCycle mulai dari vertex 0 dengan seen berisi false semua.",
      en: "This undirected graph has two edges: 0-1 and 0-2. main calls hasCycle from vertex 0 with seen holding only false.",
    },
    code: `boolean hasCycle(int[][] graph, boolean[] seen, int u) {
    seen[u] = true;
    for (int v : graph[u]) {
        if (seen[v]) return true;
        if (hasCycle(graph, seen, v)) return true;
    }
    return false;
}

void main() {
    int[][] graph = {{1, 2}, {0}, {0}};
    IO.println(hasCycle(graph, new boolean[3], 0));
}`,
    choices: [
      {
        prompt: { id: "Output program", en: "Output of the program" },
        options: [
          { id: "true, walaupun tidak ada cycle", en: "true, although there is no cycle" },
          { id: "false", en: "false" },
          { id: "StackOverflowError", en: "StackOverflowError" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang benar", en: "The correct fix" },
        options: [
          { id: "Hapus seen[u] = true", en: "Remove seen[u] = true" },
          { id: "Lewati neighbor yang merupakan parent", en: "Skip the neighbor that is the parent" },
          { id: "Selalu kembalikan false", en: "Always return false" },
        ],
      },
    ],
    explanation: {
      id: "Dari 1, neighbor 0 sudah ditandai di seen karena itu vertex asal kita. Edge yang sama terbaca dari dua sisi, bukan cycle. Kirim parent sebagai parameter dan lewati vertex itu.",
      en: "From 1, neighbor 0 is already marked in seen because it is where we came from. That is the same edge read from its other side, not a cycle. Pass the parent as a parameter and skip it.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "java-dfs-2-count-components",
    prompt: {
      id: "Graph tidak berarah punya vertex 0 sampai n - 1, dengan n paling banyak 100. Tulis countComponents(n, edges) yang mengembalikan jumlah connected component. Vertex tanpa edge adalah satu component. edges boleh mengandung cycle.",
      en: "An undirected graph has vertices 0 to n - 1, with n at most 100. Write countComponents(n, edges), which returns the number of connected components. A vertex without edges is one component. edges may form cycles.",
    },
    starter: `int countComponents(int n, int[][] edges) {
    return 0;
}`,
    solution: `void mark(List<List<Integer>> graph, boolean[] seen, int u) {
    seen[u] = true;
    for (int v : graph.get(u)) {
        if (!seen[v]) mark(graph, seen, v);
    }
}

int countComponents(int n, int[][] edges) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        graph.add(new ArrayList<>());
    }
    for (int[] edge : edges) {
        graph.get(edge[0]).add(edge[1]);
        graph.get(edge[1]).add(edge[0]);
    }
    boolean[] seen = new boolean[n];
    int count = 0;
    for (int u = 0; u < n; u++) {
        if (!seen[u]) {
            count++;
            mark(graph, seen, u);
        }
    }
    return count;
}`,
    explanation: {
      id: "Setiap DFS baru menandai satu component penuh, jadi hitung berapa kali DFS dimulai. Rumus n dikurangi jumlah edge salah jika ada cycle.",
      en: "Every new DFS marks one whole component, so count how many times a DFS starts. The formula n minus the number of edges is wrong when there is a cycle.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countComponents(5, new int[][]{{0, 1}, {3, 4}})", expected: "3" },
        { call: "countComponents(3, new int[][]{{0, 1}, {1, 2}})", expected: "1" },
        { call: "countComponents(0, new int[][]{})", expected: "0", hidden: true },
        { call: "countComponents(4, new int[][]{})", expected: "4", hidden: true },
        { call: "countComponents(4, new int[][]{{0, 1}, {1, 2}, {2, 0}})", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dfs-2-state-trace",
    prompt: {
      id: "Graph ini berarah. state berisi 0 (belum dikunjungi), 1 (masih di jalur aktif), atau 2 (selesai). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1].",
      en: "This graph is directed. state holds 0 (not visited), 1 (on the active path) or 2 (finished). Fill in the variables right after the given line has run. Write an array like [0, 1].",
    },
    explanation: {
      id: "Vertex menjadi 1 saat dimasuki dan 2 saat semua neighbornya selesai. Vertex 1 selesai lebih dulu, lalu 3. Saat 2 memeriksa 1, statusnya sudah 2, jadi itu bukan cycle.",
      en: "A vertex becomes 1 when entered and 2 when all its neighbors are done. Vertex 1 finishes first, then 3. When 2 checks 1, its state is already 2, so that is not a cycle.",
    },
    task: {
      type: "trace",
      code: `void visit(int[][] graph, int[] state, int u) {
    state[u] = 1;
    for (int v : graph[u]) {
        if (state[v] == 0) visit(graph, state, v);
    }
    state[u] = 2;
}

void main() {
    int[][] graph = {{3, 2}, {}, {1}, {1}};
    int[] state = new int[4];
    visit(graph, state, 0);
    IO.println(Arrays.toString(state));
}`,
      checkpoints: [
        { line: 2, visit: 3, variables: ["u", "state"] },
        { line: 6, visit: 2, variables: ["u", "state"] },
        { line: 2, visit: 4, variables: ["u", "state"] },
      ],
    },
  },
  {
    ...base,
    id: "java-dfs-2-which-cycle",
    prompt: {
      id: "Keduanya graph berarah. A punya edge 0 -> 1, 0 -> 2, 1 -> 2. B punya edge 0 -> 2, 2 -> 1, 1 -> 0. DFS memakai tiga status: belum, aktif, selesai.",
      en: "Both graphs are directed. A has the edges 0 -> 1, 0 -> 2, 1 -> 2. B has the edges 0 -> 2, 2 -> 1, 1 -> 0. DFS uses three states: new, active, finished.",
    },
    choices: [
      {
        prompt: { id: "Graph yang punya cycle", en: "Which graph has a cycle" },
        options: [
          { id: "A saja", en: "Only A" },
          { id: "A dan B", en: "A and B" },
          { id: "B saja", en: "Only B" },
        ],
      },
      {
        prompt: { id: "Cycle terdeteksi saat DFS menemukan edge ke vertex yang...", en: "A cycle is detected when DFS finds an edge to a vertex that is..." },
        options: [
          { id: "aktif", en: "active" },
          { id: "selesai", en: "finished" },
          { id: "belum dikunjungi", en: "new" },
        ],
      },
    ],
    explanation: {
      id: "Di A, vertex 2 dicapai dua kali, tetapi tidak ada arah yang kembali. Di B, edge 1 -> 0 menuju vertex yang masih aktif di jalur saat ini. Sekadar pernah dikunjungi belum berarti cycle.",
      en: "In A, vertex 2 is reached twice, but no direction leads back. In B, the edge 1 -> 0 points to a vertex still active on the current path. Being visited before does not yet mean a cycle.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "java-dfs-2-has-cycle",
    prompt: {
      id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex, dan tidak harus terhubung. Tulis hasCycle(graph) yang mengembalikan true jika ada cycle di mana saja. Edge dari vertex ke dirinya sendiri adalah cycle.",
      en: "graph is a directed adjacency list with at most 100 vertices, not necessarily connected. Write hasCycle(graph), which returns true when there is a cycle anywhere. An edge from a vertex to itself is a cycle.",
    },
    starter: `boolean hasCycle(int[][] graph) {
    return false;
}`,
    solution: `boolean search(int[][] graph, int[] state, int u) {
    state[u] = 1;
    for (int v : graph[u]) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && search(graph, state, v)) return true;
    }
    state[u] = 2;
    return false;
}

boolean hasCycle(int[][] graph) {
    int[] state = new int[graph.length];
    for (int u = 0; u < graph.length; u++) {
        if (state[u] == 0 && search(graph, state, u)) return true;
    }
    return false;
}`,
    explanation: {
      id: "Edge ke vertex aktif berarti kita kembali ke jalur sendiri. Vertex yang selesai aman untuk dilewati. Mulai DFS dari setiap vertex yang belum dikunjungi, karena cycle bisa ada di bagian yang tidak terhubung dengan vertex 0.",
      en: "An edge to an active vertex means we came back to our own path. Finished vertices are safe to skip. Start a DFS from every new vertex, because a cycle can sit in a part that vertex 0 does not reach.",
    },
    task: {
      type: "code",
      tests: [
        { call: "hasCycle(new int[][]{{1}, {2}, {0}})", expected: "true" },
        { call: "hasCycle(new int[][]{{1, 2}, {2}, {}})", expected: "false" },
        { call: "hasCycle(new int[][]{})", expected: "false", hidden: true },
        { call: "hasCycle(new int[][]{{0}})", expected: "true", hidden: true },
        { call: "hasCycle(new int[][]{{}, {2}, {3}, {1}})", expected: "true", hidden: true },
        { call: "hasCycle(new int[][]{{1, 2}, {3}, {3}, {}})", expected: "false", hidden: true },
      ],
    },
  },
];

export const dfs2: LevelContent = {
  lesson: {
    level: "dfs-2",
    sections: [
      {
        title: { id: "Pulau-pulau dalam graph", en: "Islands inside a graph" },
        body: {
          id: "Bayangkan gugusan pulau. Di satu pulau kamu bisa berjalan ke mana saja, tetapi tidak ada jembatan ke pulau lain. Pada graph tidak berarah, setiap pulau seperti itu disebut connected component.\n\nSatu DFS menandai tepat satu component. Jadi loop semua vertex, dan setiap kali bertemu vertex yang belum ditandai, tambah hitungan lalu jalankan DFS dari sana. Totalnya tetap O(V + E).",
          en: "Imagine a group of islands. On one island you can walk anywhere, but no bridge leads to another. In an undirected graph, each such island is called a connected component.\n\nOne DFS marks exactly one component. So loop over all vertices, and every time you meet an unmarked one, add to the count and run a DFS from there. The total is still O(V + E).",
        },
      },
      {
        title: { id: "Menghitung component", en: "Counting components" },
        body: {
          id: "Di program ini ada empat vertex. DFS dari 0 menandai 0 dan 1. Vertex 1 dilewati. Vertex 2 belum ditandai, jadi hitungan bertambah dan 2 serta 3 ditandai. Hasilnya 2.\n\n`visit` menerima referensi ke array `seen`, jadi tanda yang ia buat terlihat oleh pemanggil. Berbeda dengan `int`: kalau method menambah parameter `int`, yang berubah hanya salinannya. Karena itu `count` dihitung di `main`.",
          en: "This program has four vertices. The DFS from 0 marks 0 and 1. Vertex 1 is skipped. Vertex 2 is not marked, so the count goes up and 2 and 3 are marked. The result is 2.\n\n`visit` receives a reference to the `seen` array, so the marks it makes are visible to the caller. An `int` is different: when a method adds to an `int` parameter, only its copy changes. That is why `count` is kept in `main`.",
        },
        code: `void visit(int[][] graph, boolean[] seen, int u) {
    seen[u] = true;
    for (int v : graph[u]) {
        if (!seen[v]) visit(graph, seen, v);
    }
}

void main() {
    int[][] graph = {{1}, {0}, {3}, {2}};
    boolean[] seen = new boolean[4];
    int count = 0;
    for (int u = 0; u < graph.length; u++) {
        if (!seen[u]) {
            count++;
            visit(graph, seen, u);
        }
    }
    IO.println(count);
}`,
      },
      {
        title: { id: "Cycle pada graph tidak berarah", en: "Cycles in undirected graphs" },
        body: {
          id: "Edge tidak berarah tercatat dua arah. Dari `v` kamu selalu melihat vertex asalmu, dan itu bukan cycle. Kirim vertex asal sebagai parameter `parent`.\n\nKalau kamu melihat neighbor yang sudah ditandai dan bukan `parent`, ada cycle. Ini berlaku untuk graph tanpa edge ganda.",
          en: "An undirected edge is recorded in both directions. From `v` you always see the vertex you came from, and that is not a cycle. Pass that vertex as a parameter named `parent`.\n\nIf you see a marked neighbor that is not `parent`, there is a cycle. This holds for graphs without repeated edges.",
        },
      },
      {
        title: { id: "Cycle pada graph berarah", en: "Cycles in directed graphs" },
        body: {
          id: "Pada graph berarah, pernah dikunjungi saja belum cukup. Pada edge 0 -> 1, 0 -> 2, 1 -> 2, vertex 2 dicapai dua kali tanpa ada jalan kembali.\n\nPakai tiga status di `int[] state`. 0 berarti belum, 1 berarti aktif di call stack, 2 berarti selesai. Ubah menjadi 1 saat masuk dan 2 saat keluar. Edge ke vertex berstatus 1 berarti jalurmu kembali ke dirinya sendiri: cycle. Edge ke vertex berstatus 2 aman.",
          en: "In a directed graph, having visited a vertex is not enough. With the edges 0 -> 1, 0 -> 2, 1 -> 2, vertex 2 is reached twice with no way back.\n\nUse three states in an `int[] state`. 0 means new, 1 means active on the call stack, 2 means finished. Set 1 on entry and 2 on exit. An edge to a vertex in state 1 means your path returns to itself: a cycle. An edge to a vertex in state 2 is safe.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Berarah atau tidak? Itu menentukan cara mendeteksi cycle. Sudahkah DFS dimulai dari setiap vertex yang belum ditandai? Sudahkah status diubah menjadi selesai sebelum `return false`? Uji graph kosong, vertex terpisah, edge ke diri sendiri, dan cycle yang jauh dari vertex 0.\n\nUntuk melacak cycle pada graph berarah, tulis array status setelah setiap masuk dan keluar. Vertex berstatus 1 selalu membentuk satu jalur dari awal DFS sampai posisimu sekarang.\n\nItu sebabnya edge ke vertex berstatus 1 pasti menutup lingkaran. Kalau kamu lupa mengubah status menjadi 2, cabang lain yang bertemu di vertex yang sama akan salah dilaporkan sebagai cycle. Coba buktikan sendiri dengan empat vertex berbentuk belah ketupat.",
          en: "Directed or not? That decides how to detect a cycle. Is a DFS started from every unmarked vertex? Is the state set to finished before `return false`? Test an empty graph, isolated vertices, an edge to itself and a cycle far from vertex 0.\n\nTo trace a cycle search on a directed graph, write down the state array after every entry and exit. The vertices in state 1 always form one path from the start of the DFS to where you are now.\n\nThat is why an edge to a vertex in state 1 surely closes a loop. If you forget to set the state to 2, two branches meeting at the same vertex are wrongly reported as a cycle. Try it yourself with four vertices shaped like a diamond.",
        },
      },
    ],
  },
  questions,
};

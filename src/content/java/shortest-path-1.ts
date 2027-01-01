import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "shortest-path-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

const questions: Question[] = [
  {
    ...base,
    id: "java-shortest-path-1-fewest-or-cheapest",
    prompt: {
      id: "Edge berarah dengan bobot: A -> B (15), A -> C (4), C -> D (3), D -> B (2). Jawab untuk perjalanan dari A ke B.",
      en: "Directed weighted edges: A -> B (15), A -> C (4), C -> D (3), D -> B (2). Answer for the trip from A to B.",
    },
    choices: [
      { prompt: { id: "Total bobot termurah", en: "Cheapest total weight" }, options: options("15", "11", "9", "7") },
      {
        prompt: { id: "Jumlah edge pada jalur yang ditemukan BFS biasa", en: "Edges on the path plain BFS finds" },
        options: options("1", "2", "3"),
      },
    ],
    explanation: {
      id: "Jalur A, C, D, B berbobot 4 + 3 + 2 = 9. BFS mengabaikan bobot dan memilih edge langsung karena hanya 1 edge, padahal bobotnya 15. Edge paling sedikit belum tentu paling murah.",
      en: "The path A, C, D, B weighs 4 + 3 + 2 = 9. BFS ignores weights and takes the direct edge because it is only 1 edge, although it weighs 15. Fewest edges is not the same as cheapest.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "java-shortest-path-1-relax",
    prompt: {
      id: "Edge {source, target, weight} berarah. Relaxation memperbarui jarak jika lewat source lebih murah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Edge {source, target, weight} is directed. Relaxation updates a distance when going through source is cheaper. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "`dist[2]` awalnya 11 lewat edge langsung, lalu turun menjadi 9 lewat node 1. Setelah itu `dist[3]` dihitung dari 9, bukan dari 11. Kesalahan umum adalah memakai jarak lama.",
      en: "`dist[2]` is first 11 through the direct edge, then drops to 9 through node 1. After that `dist[3]` is computed from 9, not from 11. A common mistake is to use the old distance.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] edges = {{0, 2, 11}, {0, 1, 4}, {1, 2, 5}, {2, 3, 3}};
    int[] dist = {0, 100, 100, 100};
    for (int[] edge : edges) {
        int cost = dist[edge[0]] + edge[2];
        if (cost < dist[edge[1]]) dist[edge[1]] = cost;
        IO.println(edge[1] + " " + dist[edge[1]]);
    }
}`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["cost", "dist"] },
        { line: 7, visit: 3, variables: ["cost", "dist"] },
        { line: 7, visit: 4, variables: ["cost", "dist"] },
      ],
    },
  },
  {
    ...base,
    id: "java-shortest-path-1-distances",
    prompt: {
      id: "Ada n node bernomor 0 sampai n - 1, dengan 1 ≤ n ≤ 100. Ada paling banyak 1000 edge {source, target, weight} yang berarah, dengan weight dari 0 sampai 1000. Lengkapi distances(n, edges, start) yang mengembalikan array int berisi total bobot termurah dari start ke setiap node, dengan -1 untuk node yang tidak bisa dicapai.",
      en: "There are n nodes numbered 0 to n - 1, with 1 ≤ n ≤ 100. There are at most 1000 directed edges {source, target, weight}, with weight from 0 to 1000. Complete distances(n, edges, start), which returns an int array with the cheapest total weight from start to every node, using -1 for nodes that cannot be reached.",
    },
    starter: `int[] distances(int n, int[][] edges, int start) {
    return new int[n];
}`,
    solution: `int[] distances(int n, int[][] edges, int start) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[start] = 0;
    PriorityQueue<int[]> queue = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    queue.add(new int[]{0, start});
    while (!queue.isEmpty()) {
        int[] entry = queue.poll();
        int d = entry[0];
        int node = entry[1];
        if (d > dist[node]) continue;
        for (int[] edge : edges) {
            if (edge[0] == node && d + edge[2] < dist[edge[1]]) {
                dist[edge[1]] = d + edge[2];
                queue.add(new int[]{dist[edge[1]], edge[1]});
            }
        }
    }
    for (int i = 0; i < n; i++) {
        if (dist[i] == Integer.MAX_VALUE) dist[i] = -1;
    }
    return dist;
}`,
    explanation: {
      id: "Dijkstra berulang kali mengambil entry {jarak, node} dengan jarak terkecil dari `PriorityQueue`, lalu me-relax edge keluarnya. Karena bobot tidak negatif, jarak node yang diambil pertama kali sudah final. `d` selalu jarak nyata, jadi `d + edge[2]` tidak overflow. Ubah `Integer.MAX_VALUE` menjadi -1 hanya di akhir.",
      en: "Dijkstra repeatedly takes the {distance, node} entry with the smallest distance from the `PriorityQueue` and relaxes its outgoing edges. Since no weight is negative, the distance of a node is final the first time it is taken. `d` is always a real distance, so `d + edge[2]` does not overflow. Turn `Integer.MAX_VALUE` into -1 only at the end.",
    },
    task: {
      type: "code",
      tests: [
        { call: "distances(3, new int[][]{{0, 1, 7}, {0, 2, 1}, {2, 1, 4}}, 0)", expected: "new int[]{0, 5, 1}" },
        { call: "distances(3, new int[][]{{0, 1, 5}}, 0)", expected: "new int[]{0, 5, -1}" },
        { call: "distances(1, new int[][]{}, 0)", expected: "new int[]{0}", hidden: true },
        { call: "distances(3, new int[][]{{0, 1, 2}, {2, 1, 3}}, 2)", expected: "new int[]{-1, 3, 0}", hidden: true },
        { call: "distances(3, new int[][]{{0, 1, 0}, {1, 2, 0}, {0, 2, 8}, {0, 1, 6}}, 0)", expected: "new int[]{0, 0, 0}", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-shortest-path-1-order",
    prompt: {
      id: "Program ini menjalankan Dijkstra pada graph berarah. graph[v] berisi pasangan {tetangga, bobot}. Tulis semua output program, satu baris per IO.println().",
      en: "This program runs Dijkstra on a directed graph. graph[v] holds pairs of {neighbor, weight}. Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Queue selalu mengeluarkan jarak terkecil: node 0, lalu 2 (jarak 3), lalu 1 (jarak 7), lalu 3 (jarak 8). Entry lama untuk node 1 (jarak 9) dan node 3 (jarak 14) masih ada di queue, tetapi dilewati oleh `continue` karena jaraknya sudah usang.",
      en: "The queue always gives back the smallest distance: node 0, then 2 (distance 3), then 1 (distance 7), then 3 (distance 8). The old entries for node 1 (distance 9) and node 3 (distance 14) are still in the queue, but `continue` skips them because their distance is out of date.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[][][] graph = {{{1, 9}, {2, 3}}, {{3, 1}}, {{1, 4}, {3, 11}}, {}};
    int[] dist = {0, 100, 100, 100};
    PriorityQueue<int[]> queue = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    queue.add(new int[]{0, 0});
    while (!queue.isEmpty()) {
        int[] entry = queue.poll();
        int d = entry[0];
        int node = entry[1];
        if (d > dist[node]) continue;
        IO.println(node + " " + d);
        for (int[] edge : graph[node]) {
            if (d + edge[1] < dist[edge[0]]) {
                dist[edge[0]] = d + edge[1];
                queue.add(new int[]{dist[edge[0]], edge[0]});
            }
        }
    }
}`,
    },
  },
  {
    ...base,
    id: "java-shortest-path-1-negative",
    prompt: {
      id: "Edge berarah: A -> B (4), A -> C (7), C -> B (-6). Versi Dijkstra ini tidak pernah mengubah jarak node yang sudah selesai. Berapa jarak B yang ia laporkan, dan berapa yang benar?",
      en: "Directed edges: A -> B (4), A -> C (7), C -> B (-6). This version of Dijkstra never changes the distance of a finished node. What distance does it report for B, and what is the correct one?",
    },
    choices: [
      { prompt: { id: "Dilaporkan", en: "Reported" }, options: options("1", "4", "7") },
      { prompt: { id: "Benar", en: "Correct" }, options: options("1", "4", "-6") },
    ],
    explanation: {
      id: "B selesai lebih dulu dengan jarak 4 karena lebih kecil daripada 7. Padahal A, C, B berbobot 7 - 6 = 1. Bobot negatif mematahkan anggapan bahwa jalur hanya bisa makin mahal.",
      en: "B is finished first with distance 4 because it is smaller than 7. But A, C, B weighs 7 - 6 = 1. A negative weight breaks the assumption that a path can only get more expensive.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "java-shortest-path-1-path",
    prompt: {
      id: "Node bernomor 0 sampai n - 1, dengan 1 ≤ n ≤ 100. Ada paling banyak 1000 edge {source, target, weight} yang berarah, dengan weight dari 1 sampai 1000, dan setiap input punya paling banyak satu jalur termurah dari start ke goal. Lengkapi cheapestPath(n, edges, start, goal) yang mengembalikan List berisi node-node jalur itu berurutan dari start sampai goal. Jika goal tidak bisa dicapai, kembalikan List kosong. Jika start sama dengan goal, kembalikan List berisi start saja.",
      en: "Nodes are numbered 0 to n - 1, with 1 ≤ n ≤ 100. There are at most 1000 directed edges {source, target, weight}, with weight from 1 to 1000, and every input has at most one cheapest path from start to goal. Complete cheapestPath(n, edges, start, goal), which returns a List with the nodes of that path in order from start to goal. If goal cannot be reached, return an empty List. If start equals goal, return a List holding only start.",
    },
    starter: `List<Integer> cheapestPath(int n, int[][] edges, int start, int goal) {
    return new ArrayList<>();
}`,
    solution: `List<Integer> cheapestPath(int n, int[][] edges, int start, int goal) {
    int[] dist = new int[n];
    int[] prev = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    Arrays.fill(prev, -1);
    dist[start] = 0;
    PriorityQueue<int[]> queue = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    queue.add(new int[]{0, start});
    while (!queue.isEmpty()) {
        int[] entry = queue.poll();
        int d = entry[0];
        int node = entry[1];
        if (d > dist[node]) continue;
        for (int[] edge : edges) {
            if (edge[0] == node && d + edge[2] < dist[edge[1]]) {
                dist[edge[1]] = d + edge[2];
                prev[edge[1]] = node;
                queue.add(new int[]{dist[edge[1]], edge[1]});
            }
        }
    }
    List<Integer> path = new ArrayList<>();
    if (dist[goal] == Integer.MAX_VALUE) return path;
    for (int v = goal; v != -1; v = prev[v]) path.add(0, v);
    return path;
}`,
    explanation: {
      id: "Setiap kali jarak sebuah node membaik, catat node sebelumnya di `prev`. Di akhir, telusuri catatan itu mundur dari goal, dan sisipkan tiap node di depan dengan `add(0, v)`. Sentinel untuk \"tidak ada\" adalah -1, karena 0 adalah node yang sah.",
      en: "Every time the distance of a node improves, record the node before it in `prev`. At the end, follow those records back from goal and insert each node at the front with `add(0, v)`. The sentinel for \"none\" is -1, because 0 is a real node.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestPath(4, new int[][]{{0, 3, 9}, {0, 1, 4}, {1, 3, 2}}, 0, 3)", expected: "List.of(0, 1, 3)" },
        { call: "cheapestPath(3, new int[][]{{0, 1, 1}}, 0, 2)", expected: "List.of()" },
        { call: "cheapestPath(1, new int[][]{}, 0, 0)", expected: "List.of(0)", hidden: true },
        { call: "cheapestPath(3, new int[][]{{0, 1, 1}, {1, 2, 1}}, 2, 0)", expected: "List.of()", hidden: true },
        { call: "cheapestPath(5, new int[][]{{4, 0, 10}, {4, 2, 1}, {2, 3, 1}, {3, 0, 1}, {0, 1, 1}}, 4, 1)", expected: "List.of(4, 2, 3, 0, 1)", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-shortest-path-1-walk-back",
    prompt: {
      id: "Edge {source, target, weight} berarah dan selalu dari nomor kecil ke nomor besar, jadi satu kali relaxation menurut urutan array sudah cukup. Tulis semua output program, satu baris per IO.println().",
      en: "Edge {source, target, weight} is directed and always goes from a smaller to a larger number, so one pass of relaxation in array order is enough. Write everything the program prints, one line per IO.println().",
    },
    ...varying(
      [1, 3, 5, 1, 4, 10],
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
          code: `void main() {
    int[][] edges = {{0, 1, ${a}}, {0, 2, ${b}}, {0, 4, ${f}}, {1, 3, ${c}}, {2, 3, ${d}}, {3, 4, ${e}}};
    int[] dist = {0, 1000, 1000, 1000, 1000};
    int[] prev = {-1, -1, -1, -1, -1};
    for (int[] edge : edges) {
        if (dist[edge[0]] + edge[2] < dist[edge[1]]) {
            dist[edge[1]] = dist[edge[0]] + edge[2];
            prev[edge[1]] = edge[0];
        }
    }
    for (int v = 4; v != -1; v = prev[v]) {
        IO.println(v + " " + dist[v]);
    }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-shortest-path-1-stop-early",
    prompt: {
      id: "Edge berarah: A -> B (4), A -> G (30), B -> C (5), B -> G (20), C -> G (6). Kita hanya perlu jarak dari A ke G. Jarak berapa yang dilaporkan oleh dua cara berhenti ini?",
      en: "Directed edges: A -> B (4), A -> G (30), B -> C (5), B -> G (20), C -> G (6). We only need the distance from A to G. What distance do these two ways of stopping report?",
    },
    choices: [
      {
        prompt: { id: "Berhenti begitu G pertama kali di-add ke queue", en: "Stop as soon as G is first added to the queue" },
        options: options("15", "30", "24"),
      },
      {
        prompt: {
          id: "Berhenti saat entry G keluar lewat poll()",
          en: "Stop when the entry of G comes out of poll()",
        },
        options: options("30", "15", "24"),
      },
    ],
    explanation: {
      id: "G di-add dengan 30 saat A diproses, lalu dengan 24 lewat B dan 15 lewat C. Jarak baru final saat entry G keluar dari queue, bukan saat dimasukkan. Saat itu semua node yang lebih dekat sudah diproses.",
      en: "G is added with 30 when A is processed, then with 24 through B and 15 through C. A distance is final when the entry of G comes out of the queue, not when it is added. By then every nearer node has been processed.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "java-shortest-path-1-small-infinity",
    prompt: {
      id: "Program ini memakai angka far sebagai tanda belum tercapai. Edge {source, target, weight} berarah. Tulis semua output program, satu baris per IO.println().",
      en: "This program uses the number far to mean not reached yet. Edge {source, target, weight} is directed. Write everything the program prints, one line per IO.println().",
    },
    ...varying(
      [70, 19, 16, 40],
      (int) => {
        const far = int(5, 9) * 10;
        const a = int(10, 20);
        const b = int(10, 20);
        return [far, a, b, far - a - b + int(1, 15)];
      },
      ([far, a, b, c]) => ({
        explanation: {
          id: `Node 1 dan 2 mendapat ${a} dan ${a + b}. Jalur ke node 3 berbobot ${a + b + c}, tetapi \`${a + b + c} < ${far}\` bernilai false, jadi jaraknya tidak pernah diganti dan dicetak -1 seperti node 4. Tanda tak hingga harus lebih besar dari jalur mana pun, misalnya \`Integer.MAX_VALUE\` yang tidak pernah ditambah bobot.`,
          en: `Nodes 1 and 2 get ${a} and ${a + b}. The path to node 3 weighs ${a + b + c}, but \`${a + b + c} < ${far}\` is false, so its distance is never replaced and -1 is printed, as for node 4. The mark for infinity must be larger than any path, for example \`Integer.MAX_VALUE\` that no weight is ever added to.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int far = ${far};
    int[] dist = {0, far, far, far, far};
    int[][] edges = {{0, 1, ${a}}, {1, 2, ${b}}, {2, 3, ${c}}};
    for (int[] edge : edges) {
        int cost = dist[edge[0]] + edge[2];
        if (cost < dist[edge[1]]) dist[edge[1]] = cost;
    }
    for (int v = 1; v < 5; v++) {
        IO.println(v + " " + (dist[v] == far ? -1 : dist[v]));
    }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-shortest-path-1-stale-entries",
    prompt: {
      id: "Program ini menjalankan Dijkstra dengan PriorityQueue berisi {jarak, node}. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program runs Dijkstra with a PriorityQueue of {distance, node}. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [4, 2, 7, 3, 7],
      (int) => {
        const b = int(1, 4);
        const c = int(2, 4);
        const gap = int(1, 3);
        const e = gap + int(1, 3);
        return [b, c, b + c + gap, e, c + e + int(1, 4)];
      },
      ([b, c, a, e, d]) => ({
        explanation: {
          id: `Node 1 masuk queue dua kali, dengan ${a} lalu ${b + c}. Node 3 juga dua kali, dengan ${b + d} lalu ${b + c + e}. Entry yang lebih mahal keluar belakangan dan dilewati: jarak ${a} dan ${b + d}. Karena itu \`skipped\` menjadi 2.`,
          en: `Node 1 enters the queue twice, with ${a} and then ${b + c}. Node 3 also enters twice, with ${b + d} and then ${b + c + e}. The more expensive entry comes out later and is skipped: distances ${a} and ${b + d}. That is why \`skipped\` becomes 2.`,
        },
        task: {
          type: "trace",
          code: `void main() {
    int[][][] graph = {{{1, ${a}}, {2, ${b}}}, {{3, ${e}}}, {{1, ${c}}, {3, ${d}}}, {}};
    int[] dist = {0, 1000, 1000, 1000};
    PriorityQueue<int[]> queue = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
    queue.add(new int[]{0, 0});
    int skipped = 0;
    while (!queue.isEmpty()) {
        int[] entry = queue.poll();
        int d = entry[0];
        int node = entry[1];
        if (d > dist[node]) skipped++;
        else for (int[] edge : graph[node]) {
            if (d + edge[1] < dist[edge[0]]) {
                dist[edge[0]] = d + edge[1];
                queue.add(new int[]{dist[edge[0]], edge[0]});
            }
        }
        int left = queue.size();
        IO.println(node + " " + left);
    }
}`,
          checkpoints: [
            { line: 19, visit: 3, variables: ["d", "left", "skipped"] },
            { line: 19, visit: 4, variables: ["d", "left", "skipped"] },
            { line: 19, visit: 6, variables: ["d", "left", "skipped"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-shortest-path-1-two-starts",
    prompt: {
      id: "Lima kota berjajar, dan jalannya dua arah. Rumah sakit ada di node 0 dan node 4, jadi keduanya mulai dengan jarak 0. Jika dua jarak sama, node bernomor kecil keluar lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Five towns stand in a row, and the roads go both ways. There are hospitals at node 0 and node 4, so both start with distance 0. If two distances are equal, the smaller node number comes out first. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [5, 1, 5, 2],
      (int) => {
        const right = int(1, 3);
        const left = right + int(1, 3);
        const b = int(1, 3);
        return [left, b, left + b - right + int(1, 3), right];
      },
      ([a, b, c, d]) => ({
        explanation: {
          id: `Node 0 dan 4 keluar lebih dulu karena jaraknya 0. Lalu node 3 (${d}) memberi node 2 jarak ${d + c}. Setelah itu node 1 (${a}) memperbaikinya menjadi ${a + b}. Dengan dua titik awal di queue, setiap node mendapat jarak ke rumah sakit terdekat dalam satu kali jalan.`,
          en: `Nodes 0 and 4 come out first because their distance is 0. Then node 3 (${d}) gives node 2 the distance ${d + c}. After that node 1 (${a}) improves it to ${a + b}. With two start points in the queue, every node gets the distance to its nearest hospital in a single run.`,
        },
        task: {
          type: "trace",
          code: `void main() {
    int[][][] graph = {{{1, ${a}}}, {{0, ${a}}, {2, ${b}}}, {{1, ${b}}, {3, ${c}}}, {{2, ${c}}, {4, ${d}}}, {{3, ${d}}}};
    int[] dist = {0, 100, 100, 100, 0};
    PriorityQueue<int[]> queue = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
    queue.add(new int[]{0, 0});
    queue.add(new int[]{0, 4});
    while (!queue.isEmpty()) {
        int[] entry = queue.poll();
        int d = entry[0];
        int node = entry[1];
        if (d > dist[node]) continue;
        for (int[] edge : graph[node]) {
            if (d + edge[1] < dist[edge[0]]) {
                dist[edge[0]] = d + edge[1];
                queue.add(new int[]{dist[edge[0]], edge[0]});
            }
        }
        IO.println(node);
    }
}`,
          checkpoints: [
            { line: 18, visit: 2, variables: ["node", "dist"] },
            { line: 18, visit: 3, variables: ["node", "dist"] },
            { line: 18, visit: 4, variables: ["node", "dist"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-shortest-path-1-add-constant",
    prompt: {
      id: "Edge berarah: A -> B (7), B -> C (-5), A -> C (4). Untuk menghilangkan bobot negatif, seseorang menambah 5 ke setiap edge, lalu mencari jalur termurah dari A ke C.",
      en: "Directed edges: A -> B (7), B -> C (-5), A -> C (4). To get rid of the negative weight, someone adds 5 to every edge and then looks for the cheapest path from A to C.",
    },
    choices: [
      {
        prompt: { id: "Jalur termurah sebelum dan sesudah diubah", en: "Cheapest path before and after the change" },
        options: [
          { id: "Sebelum A, B, C. Sesudah A, C", en: "Before A, B, C. After A, C" },
          { id: "Sebelum A, C. Sesudah A, C", en: "Before A, C. After A, C" },
          { id: "Sebelum A, B, C. Sesudah A, B, C", en: "Before A, B, C. After A, B, C" },
        ],
      },
      {
        prompt: { id: "Apa sebabnya?", en: "What is the reason?" },
        options: [
          { id: "Bobot 0 tidak boleh dipakai pada jalur termurah", en: "A weight of 0 may not be used on a cheapest path" },
          { id: "Setiap jalur bertambah 5, jadi urutannya tetap", en: "Every path grows by 5, so the order stays" },
          { id: "Jalur dengan lebih banyak edge mendapat tambahan lebih banyak", en: "A path with more edges gets the addition more times" },
        ],
      },
    ],
    explanation: {
      id: "Sebelum diubah, A, B, C berbobot 7 - 5 = 2 dan A, C berbobot 4. Sesudah diubah menjadi 12 + 0 = 12 dan 9. Jalur dua edge bertambah 10, jalur satu edge hanya 5. Jadi menggeser semua bobot tidak bisa dipakai untuk menyiasati bobot negatif.",
      en: "Before the change, A, B, C weighs 7 - 5 = 2 and A, C weighs 4. After it they are 12 + 0 = 12 and 9. The path with two edges grows by 10, the one with one edge only by 5. So shifting every weight is no way around negative weights.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "java-shortest-path-1-scan-cost",
    prompt: {
      id: "work(n) menjalankan Dijkstra tanpa queue pada rantai 0 -> 1 -> ... -> n - 1. Hitung hanya pemanggilan IO.println(): satu per node yang dilihat saat mencari yang terdekat, dan satu per edge yang di-relax. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) runs Dijkstra without a queue on the chain 0 -> 1 -> ... -> n - 1. Count only the IO.println() calls: one per node looked at while searching for the nearest, and one per edge relaxed. How many are there for the n in the call, what is the formula, and how does it grow?",
    },
    ...varying(
      10,
      (int) => int(6, 30),
      (n) => ({
        explanation: {
          id: `Ada ${n} ronde, dan tiap ronde melihat ${n} node, jadi ${n * n} baris. Edge-nya hanya ${n - 1}. Totalnya n² + n - 1 = ${n * n + n - 1}. Edge sedikit pun tidak mengurangi biaya pencarian node terdekat. Bagian itulah yang dipercepat oleh queue.`,
          en: `There are ${n} rounds and each one looks at ${n} nodes, so ${n * n} lines. There are only ${n - 1} edges. The total is n² + n - 1 = ${n * n + n - 1}. Having few edges does not lower the cost of finding the nearest node. That is the part a queue speeds up.`,
        },
        task: {
          type: "complexity",
          code: `void work(int n) {
    int[] dist = new int[n];
    boolean[] done = new boolean[n];
    Arrays.fill(dist, 1000);
    dist[0] = 0;
    for (int round = 0; round < n; round++) {
        int node = -1;
        for (int v = 0; v < n; v++) {
            IO.println("look " + v);
            if (!done[v] && (node == -1 || dist[v] < dist[node])) node = v;
        }
        done[node] = true;
        if (node + 1 < n) {
            IO.println("relax " + node);
            dist[node + 1] = dist[node] + 1;
        }
    }
}`,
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
    id: "java-shortest-path-1-grid",
    prompt: {
      id: "grid berisi biaya masuk setiap kotak, bulat dari 0 sampai 100, dengan 1 sampai 8 baris dan 1 sampai 8 kolom. Kamu mulai di kiri atas dan mau ke kanan bawah. Kamu boleh bergerak ke atas, bawah, kiri, atau kanan. Tulis cheapestRoute(grid) yang mengembalikan total biaya termurah dari semua kotak yang dilewati, termasuk kotak awal dan akhir.",
      en: "grid holds the cost to enter every cell, whole numbers from 0 to 100, with 1 to 8 rows and 1 to 8 columns. You start at the top left and want to reach the bottom right. You may move up, down, left or right. Write cheapestRoute(grid), which returns the cheapest total cost of all cells on the way, including the first and the last one.",
    },
    starter: `int cheapestRoute(int[][] grid) {
    return 0;
}`,
    solution: `int cheapestRoute(int[][] grid) {
    int rows = grid.length;
    int cols = grid[0].length;
    int[][] dist = new int[rows][cols];
    for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE);
    dist[0][0] = grid[0][0];
    PriorityQueue<int[]> queue = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    queue.add(new int[]{grid[0][0], 0, 0});
    int[][] moves = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
    while (!queue.isEmpty()) {
        int[] entry = queue.poll();
        int d = entry[0];
        if (d > dist[entry[1]][entry[2]]) continue;
        for (int[] move : moves) {
            int r = entry[1] + move[0];
            int c = entry[2] + move[1];
            if (r >= 0 && r < rows && c >= 0 && c < cols && d + grid[r][c] < dist[r][c]) {
                dist[r][c] = d + grid[r][c];
                queue.add(new int[]{dist[r][c], r, c});
            }
        }
    }
    return dist[rows - 1][cols - 1];
}`,
    explanation: {
      id: "Setiap kotak adalah node, dan edge ke kotak tetangga berbobot biaya masuk kotak itu. Bobotnya tidak negatif, jadi Dijkstra berlaku. Jarak awal adalah biaya kotak pertama, bukan 0. Jalur termurah bisa berbelok ke kiri atau naik, jadi mengisi tabel hanya dari atas dan kiri tidak cukup.",
      en: "Every cell is a node, and the edge into a neighbor cell weighs the cost of entering it. No weight is negative, so Dijkstra applies. The start distance is the cost of the first cell, not 0. The cheapest path may turn left or go up, so filling a table only from above and from the left is not enough.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestRoute(new int[][]{{2, 4, 2}, {2, 6, 2}, {5, 3, 2}})", expected: "12" },
        { call: "cheapestRoute(new int[][]{{3, 3, 3}, {99, 99, 3}, {3, 3, 3}, {3, 99, 99}, {3, 3, 3}})", expected: "33" },
        { call: "cheapestRoute(new int[][]{{5}})", expected: "5", hidden: true },
        { call: "cheapestRoute(new int[][]{{4, 99, 4, 4, 4}, {4, 99, 4, 99, 4}, {4, 4, 4, 99, 4}})", expected: "44", hidden: true },
        { call: "cheapestRoute(new int[3][2])", expected: "0", hidden: true },
        { call: "cheapestRoute(new int[][]{{5, 6, 7}})", expected: "18", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-shortest-path-1-signal-bug",
    prompt: {
      id: "Sinyal dikirim dari start. Edge {source, target, weight} berarah, weight adalah lama kirim, bulat dari 0 sampai 1000, dan node bernomor 0 sampai n - 1, dengan 1 ≤ n ≤ 20. Ada paling banyak 100 edge. signalTime(n, edges, start) harus mengembalikan waktu paling awal saat semua node sudah menerima sinyal lewat jalur tercepat masing-masing, atau -1 jika ada node yang tidak pernah menerimanya. Kode ini salah. Cari dan perbaiki.",
      en: "A signal is sent from start. Edge {source, target, weight} is directed, weight is the travel time, a whole number from 0 to 1000, and nodes are numbered 0 to n - 1, with 1 ≤ n ≤ 20. There are at most 100 edges. signalTime(n, edges, start) must return the earliest time at which every node has received the signal along its fastest path, or -1 if some node never gets it. This code is wrong. Find and fix the bug.",
    },
    starter: `int signalTime(int n, int[][] edges, int start) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[start] = 0;
    List<Integer> queue = new ArrayList<>();
    queue.add(start);
    for (int i = 0; i < queue.size(); i++) {
        int node = queue.get(i);
        for (int[] edge : edges) {
            if (edge[0] == node && dist[edge[1]] == Integer.MAX_VALUE) {
                dist[edge[1]] = dist[node] + edge[2];
                queue.add(edge[1]);
            }
        }
    }
    int slowest = 0;
    for (int d : dist) slowest = Math.max(slowest, d);
    return slowest == Integer.MAX_VALUE ? -1 : slowest;
}`,
    solution: `int signalTime(int n, int[][] edges, int start) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[start] = 0;
    PriorityQueue<int[]> queue = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    queue.add(new int[]{0, start});
    while (!queue.isEmpty()) {
        int[] entry = queue.poll();
        int d = entry[0];
        int node = entry[1];
        if (d > dist[node]) continue;
        for (int[] edge : edges) {
            if (edge[0] == node && d + edge[2] < dist[edge[1]]) {
                dist[edge[1]] = d + edge[2];
                queue.add(new int[]{dist[edge[1]], edge[1]});
            }
        }
    }
    int slowest = 0;
    for (int d : dist) slowest = Math.max(slowest, d);
    return slowest == Integer.MAX_VALUE ? -1 : slowest;
}`,
    explanation: {
      id: "Kode awal seperti BFS: jarak sebuah node dikunci saat pertama ditemukan, padahal jalur dengan edge lebih banyak bisa lebih cepat. Pakai Dijkstra, yaitu ganti jarak setiap kali ada yang lebih murah dan proses node terdekat lebih dulu. Jawabannya adalah jarak terbesar di antara semua node.",
      en: "The starting code behaves like BFS: the distance of a node is fixed when it is first found, although a path with more edges can be faster. Use Dijkstra: replace a distance whenever a cheaper one appears and process the nearest node first. The answer is the largest distance over all nodes.",
    },
    task: {
      type: "code",
      tests: [
        { call: "signalTime(4, new int[][]{{0, 1, 15}, {0, 2, 3}, {2, 1, 4}, {1, 3, 3}}, 0)", expected: "10" },
        { call: "signalTime(3, new int[][]{{0, 1, 6}}, 0)", expected: "-1" },
        { call: "signalTime(1, new int[][]{}, 0)", expected: "0", hidden: true },
        { call: "signalTime(3, new int[][]{{1, 0, 4}, {1, 2, 9}}, 1)", expected: "9", hidden: true },
        { call: "signalTime(3, new int[][]{{0, 1, 0}, {1, 2, 0}, {0, 2, 5}}, 0)", expected: "0", hidden: true },
        { call: "signalTime(4, new int[][]{{0, 3, 3}, {0, 1, 11}, {3, 1, 4}, {1, 2, 1}}, 0)", expected: "8", hidden: true },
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
          id: "Simpan `dist` untuk setiap node: 0 untuk awal, `Integer.MAX_VALUE` untuk lainnya. Simpan juga `PriorityQueue<int[]>` berisi {jarak, node}, dengan comparator `(a, b) -> Integer.compare(a[0], b[0])`. `poll()` mengeluarkan entry dengan jarak terkecil.\n\nLalu relax setiap edge keluarnya: kalau jarak node ditambah bobot lebih kecil daripada jarak tetangga, ganti dan `add` entry barunya.\n\nMengapa jarak node yang keluar pertama kali sudah final? Jalur lain ke node itu harus lewat node yang jaraknya tidak lebih kecil, lalu menambah bobot yang tidak negatif. Jadi tidak mungkin lebih murah.",
          en: "Keep a `dist` for every node: 0 for the start, `Integer.MAX_VALUE` for the rest. Also keep a `PriorityQueue<int[]>` of {distance, node}, with the comparator `(a, b) -> Integer.compare(a[0], b[0])`. `poll()` returns the entry with the smallest distance.\n\nThen relax each outgoing edge: if the node's distance plus the weight is smaller than the neighbor's distance, replace it and `add` the new entry.\n\nWhy is the distance final the first time a node comes out? Any other path to that node has to pass through a node that is not closer, and then adds weights that are not negative. So it cannot be cheaper.",
        },
      },
      {
        title: { id: "Jejak satu program", en: "Tracing one program" },
        body: {
          id: "Graph-nya: 0 ke 1 berbobot 8, 0 ke 2 berbobot 2, dan 2 ke 1 berbobot 3.\n\n`poll()` pertama mengambil node 0, sehingga `dist` menjadi 0, 8, 2. Yang kedua mengambil node 2 karena 2 paling kecil, lalu node 1 membaik menjadi 5. Yang ketiga mengambil node 1. Yang terakhir adalah entry lama {8, 1}, yang dilewati. Outputnya `[0, 5, 2]`.",
          en: "The graph: 0 to 1 weighs 8, 0 to 2 weighs 2, and 2 to 1 weighs 3.\n\nThe first `poll()` takes node 0, so `dist` becomes 0, 8, 2. The second takes node 2 because 2 is the smallest, and node 1 improves to 5. The third takes node 1. The last one is the old entry {8, 1}, which is skipped. The output is `[0, 5, 2]`.",
        },
        code: `void main() {
    int[][][] graph = {{{1, 8}, {2, 2}}, {}, {{1, 3}}};
    int[] dist = {0, Integer.MAX_VALUE, Integer.MAX_VALUE};
    PriorityQueue<int[]> queue = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    queue.add(new int[]{0, 0});
    while (!queue.isEmpty()) {
        int[] entry = queue.poll();
        int d = entry[0];
        int node = entry[1];
        if (d > dist[node]) continue;
        for (int[] edge : graph[node]) {
            if (d + edge[1] < dist[edge[0]]) {
                dist[edge[0]] = d + edge[1];
                queue.add(new int[]{dist[edge[0]], edge[0]});
            }
        }
    }
    IO.println(Arrays.toString(dist));
}`,
      },
      {
        title: { id: "Biaya, jalur, dan kesalahan umum", en: "Cost, paths, and common mistakes" },
        body: {
          id: "Dengan daftar tetangga dan `PriorityQueue`, waktunya `O((V + E) log V)`. Versi tanpa queue yang memindai semua node tiap ronde butuh `O(V² + E)`, lebih lambat untuk graph yang edge-nya sedikit.\n\nUntuk mendapatkan jalurnya, catat node sebelumnya setiap kali `dist` membaik, lalu telusuri mundur dari tujuan.\n\nKesalahan umum: memakai Dijkstra dengan bobot negatif, memakai BFS untuk bobot berbeda, dan menghitung `Integer.MAX_VALUE + weight`, yang overflow menjadi negatif. Di program atas, hanya jarak dari entry di queue yang ditambah, jadi aman.",
          en: "With neighbor lists and a `PriorityQueue`, the time is `O((V + E) log V)`. A version without a queue that scans all nodes each round takes `O(V² + E)`, which is slower for graphs with few edges.\n\nTo get the path, record the previous node every time `dist` improves, then walk back from the target.\n\nCommon mistakes: using Dijkstra with negative weights, using BFS with unequal weights, and computing `Integer.MAX_VALUE + weight`, which overflows to a negative number. In the program above only distances from queue entries are added to, so it is safe.",
        },
      },
      {
        title: { id: "Checklist sebelum menjawab", en: "Checklist before answering" },
        body: {
          id: "Pertama, cek arah edge. Kedua, pastikan tidak ada bobot negatif. Ketiga, tulis tabel `dist` dan isi queue. Keempat, di setiap langkah ambil entry dengan jarak terkecil, bukan yang baru saja dimasukkan. Kelima, baca hasil setelah queue kosong, karena jarak sementara masih bisa turun.",
          en: "First, check the direction of the edges. Second, make sure no weight is negative. Third, write a `dist` table and the contents of the queue. Fourth, in every step take the entry with the smallest distance, not the one added last. Fifth, read the results after the queue is empty, because a tentative distance can still drop.",
        },
      },
    ],
  },
  questions,
};

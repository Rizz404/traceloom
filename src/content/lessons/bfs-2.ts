import type { Lesson } from "../types";

export const bfs2: Lesson = {
  level: "bfs-2",
  sections: [
    {
      title: { id: "Langkah paling sedikit", en: "The fewest steps" },
      body: {
        id: `Bayangkan kamu naik kereta dan ingin melewati stasiun sesedikit mungkin. Kamu cek semua stasiun yang berjarak satu pemberhentian, lalu dua, lalu tiga. Saat tujuan muncul pertama kali, tidak mungkin ada jalur yang lebih pendek.

BFS memproses vertex berurutan menurut jarak. Karena itu pada graph tanpa bobot, BFS memberi jarak terpendek dalam jumlah edge.`,
        en: `Imagine you ride a train and want to pass as few stations as possible. You check every station one stop away, then two, then three. When your destination first appears, no shorter route can exist.

BFS processes vertices in order of distance. So on an unweighted graph, BFS gives the shortest distance counted in edges.`,
      },
    },
    {
      title: { id: "Menyimpan jarak dan parent", en: "Keeping distance and parent" },
      body: {
        id: `Array \`dist\` menyimpan jarak dan sekaligus menjadi catatan visited: -1 berarti belum ditemukan. Array \`parent\` menyimpan dari mana vertex pertama kali ditemukan.

Di program ini, 3 ditemukan dari 1, sehingga \`parent[3]\` = 1 dan \`dist[3]\` = 2. Untuk membaca jalur, mulai dari tujuan, ikuti \`parent\` sampai -1, lalu balik urutannya. Hasilnya 0, 1, 3.

Jalur 0, 2, 3 sama pendeknya. Yang terpilih bergantung pada urutan neighbor.`,
        en: `The array \`dist\` keeps distances and also serves as the visited record: -1 means not found yet. The array \`parent\` keeps where a vertex was first found from.

In this program, 3 is found from 1, so \`parent[3]\` = 1 and \`dist[3]\` = 2. To read the path, start at the goal, follow \`parent\` until -1, then reverse the order. The result is 0, 1, 3.

The path 0, 2, 3 is just as short. Which one is picked depends on neighbor order.`,
      },
      code: `const graph = [[1, 2], [3], [3], []];
const dist = [0, -1, -1, -1], parent = [-1, -1, -1, -1];
const queue = [0];
for (let head = 0; head < queue.length; head++) {
  const u = queue[head];
  for (const v of graph[u]) {
    if (dist[v] !== -1) continue;
    dist[v] = dist[u] + 1;
    parent[v] = u;
    queue.push(v);
  }
}
const path: number[] = [];
for (let v = 3; v !== -1; v = parent[v]) path.push(v);
console.log(dist[3], path.reverse());`,
    },
    {
      title: { id: "Grid juga graph", en: "A grid is a graph too" },
      body: {
        id: `Pada grid, setiap sel adalah vertex, dan sel bebas yang bersebelahan dihubungkan edge. Kamu tidak perlu membangun adjacency list. Cukup hitung empat arah dari sel saat ini.

Untuk setiap arah, periksa tiga hal: masih di dalam grid, bukan tembok, dan belum dikunjungi. Waktunya sebanding dengan jumlah sel.`,
        en: `In a grid, every cell is a vertex, and neighboring open cells are linked by edges. You do not need to build an adjacency list. Just work out the four directions from the current cell.

For each direction, check three things: still inside the grid, not a wall and not visited. The time is in proportion to the number of cells.`,
      },
    },
    {
      title: { id: "Kapan tidak berlaku", en: "When it does not apply" },
      body: {
        id: `BFS menghitung edge, bukan bobot. Kalau satu jalan panjangnya 10 dan dua jalan lain totalnya 3, BFS tetap memilih yang satu jalan. Untuk bobot yang berbeda kamu butuh algoritma lain, yang akan dipelajari nanti.

Kesalahan lain: tidak menangani tujuan yang tidak tercapai, dan lupa bahwa jarak ke diri sendiri adalah 0. Pada graph berarah, jalur hanya boleh mengikuti arah edge.

Biaya BFS tetap O(V + E) dengan memori O(V).

Saat menulis BFS untuk jarak, tentukan dulu tiga hal. Apa satu vertex itu? Bisa nomor, sel pada grid, atau keadaan lain. Ke mana saja kamu bisa pindah dalam satu langkah? Kapan pencarian boleh berhenti?

Berhenti saat tujuan ditemukan menghemat kerja, tetapi worst case tetap harus memeriksa semua vertex yang tercapai. Uji juga kasus awal sama dengan tujuan, tujuan yang tertutup tembok, dan dua jalur yang sama panjang.`,
        en: `BFS counts edges, not weights. If one road is 10 long and two other roads add up to 3, BFS still picks the single road. For differing weights you need another algorithm, which comes later.

Other mistakes: not handling a goal that cannot be reached, and forgetting that the distance to itself is 0. In a directed graph, a path may only follow edge directions.

The cost of BFS stays O(V + E) with O(V) memory.

When you write a BFS for distances, decide three things first. What is one vertex? It can be a number, a grid cell or some other state. Where can you move in one step? When may the search stop?

Stopping when the goal is found saves work, but the worst case still has to check every reachable vertex. Also test a start equal to the goal, a goal closed off by walls and two paths of the same length.`,
      },
    },
  ],
};

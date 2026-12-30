import type { Lesson } from "../types";

export const shortestPath1: Lesson = {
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
        id: "Simpan `dist` untuk setiap node: 0 untuk awal, tak hingga untuk lainnya. Di tiap ronde, ambil node belum selesai dengan `dist` terkecil. Jaraknya sudah final.\n\nLalu relax setiap edge keluarnya: kalau `dist[node] + weight` lebih kecil daripada `dist[to]`, ganti.\n\nMengapa final? Jalur lain ke node itu harus lewat node yang jaraknya tidak lebih kecil, lalu menambah bobot yang tidak negatif. Jadi tidak mungkin lebih murah.",
        en: "Keep a `dist` for every node: 0 for the start, infinity for the rest. In each round, take the unfinished node with the smallest `dist`. Its distance is final.\n\nThen relax each outgoing edge: if `dist[node] + weight` is smaller than `dist[to]`, replace it.\n\nWhy is it final? Any other path to that node has to pass through a node that is not closer, and then adds weights that are not negative. So it cannot be cheaper.",
      },
    },
    {
      title: { id: "Jejak satu program", en: "Tracing one program" },
      body: {
        id: "Graph-nya: 0 ke 1 berbobot 4, 0 ke 2 berbobot 1, dan 2 ke 1 berbobot 2.\n\nRonde 1 mengambil node 0, sehingga `dist` menjadi 0, 4, 1. Ronde 2 mengambil node 2 karena 1 paling kecil, lalu node 1 membaik menjadi 3. Ronde 3 mengambil node 1. Outputnya `0 3 1`.",
        en: "The graph: 0 to 1 weighs 4, 0 to 2 weighs 1, and 2 to 1 weighs 2.\n\nRound 1 takes node 0, so `dist` becomes 0, 4, 1. Round 2 takes node 2 because 1 is the smallest, and node 1 improves to 3. Round 3 takes node 1. The output is `0 3 1`.",
      },
      code: `const graph = [[[1, 4], [2, 1]], [], [[1, 2]]];
const dist = [0, Infinity, Infinity];
const done = [false, false, false];
for (let round = 0; round < 3; round++) {
  let node = -1;
  for (let v = 0; v < 3; v++)
    if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
  done[node] = true;
  for (const [to, w] of graph[node])
    dist[to] = Math.min(dist[to], dist[node] + w);
}
console.log(dist.join(" "));`,
    },
    {
      title: { id: "Biaya, jalur, dan kesalahan umum", en: "Cost, paths, and common mistakes" },
      body: {
        id: "Versi ini memindai semua node tiap ronde. Dengan V node dan daftar tetangga, waktunya `O(V² + E)`. Memakai min-heap bisa menjadi `O((V + E) log V)`, lebih baik untuk graph yang edge-nya sedikit.\n\nUntuk mendapatkan jalurnya, catat node sebelumnya setiap kali `dist` membaik, lalu telusuri mundur dari tujuan.\n\nKesalahan umum: memakai Dijkstra dengan bobot negatif, memakai BFS untuk bobot berbeda, dan lupa node yang tidak tercapai tetap tak hingga.",
        en: "This version scans all nodes each round. With V nodes and neighbor lists, the time is `O(V² + E)`. A min-heap can make it `O((V + E) log V)`, which is better for graphs with few edges.\n\nTo get the path, record the previous node every time `dist` improves, then walk back from the target.\n\nCommon mistakes: using Dijkstra with negative weights, using BFS with unequal weights, and forgetting that unreachable nodes stay at infinity.",
      },
    },
    {
      title: { id: "Checklist sebelum menjawab", en: "Checklist before answering" },
      body: {
        id: "Pertama, cek arah edge. Kedua, pastikan tidak ada bobot negatif. Ketiga, tulis tabel `dist` dan tandai node yang sudah selesai. Keempat, di setiap ronde pilih angka terkecil di antara node yang belum selesai, bukan node yang baru saja ditemukan. Kelima, baca hasil setelah semua ronde, karena jarak sementara masih bisa turun.",
        en: "First, check the direction of the edges. Second, make sure no weight is negative. Third, write a `dist` table and mark the finished nodes. Fourth, in every round pick the smallest number among the unfinished nodes, not the node you found last. Fifth, read the results after all rounds, because a tentative distance can still drop.",
      },
    },
  ],
};

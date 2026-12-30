import type { Lesson } from "../types";

export const graph1: Lesson = {
  level: "graph-1",
  sections: [
    {
      title: { id: "Titik dan hubungan", en: "Points and connections" },
      body: {
        id: `Bayangkan peta kota dan jalan di antaranya. Kota adalah titik, dan jalan adalah hubungan antara dua titik. Struktur seperti itu disebut graph.

Titiknya disebut vertex, dan hubungannya disebut edge. Teman di media sosial, halaman yang saling menautkan, dan sel pada labirin semuanya bisa dilihat sebagai graph.

Tree adalah graph yang khusus: semua terhubung dan tidak ada jalan memutar. Graph biasa lebih bebas. Ia boleh punya cycle, yaitu jalur yang kembali ke titik awal, dan boleh punya bagian yang terpisah.`,
        en: `Imagine a map of towns and the roads between them. The towns are points, and each road connects two points. Such a structure is called a graph.

The points are called vertices, and the connections are called edges. Friends on a social network, pages that link to each other and cells of a maze can all be seen as graphs.

A tree is a special graph: everything is connected and there is no way round. A general graph is freer. It may have cycles, which are paths that return to their start, and it may have separate parts.`,
      },
    },
    {
      title: { id: "Arah dan bobot", en: "Direction and weight" },
      body: {
        id: `Edge tidak berarah berlaku dua arah, seperti pertemanan. Edge berarah hanya satu arah, seperti mengikuti akun. Edge juga bisa punya bobot, misalnya panjang jalan.

Degree adalah jumlah edge pada sebuah vertex. Pada graph berarah kita membedakan in-degree, yang masuk, dan out-degree, yang keluar.`,
        en: `An undirected edge works both ways, like a friendship. A directed edge works one way, like following an account. An edge may also have a weight, such as the length of a road.

The degree of a vertex is the number of its edges. In a directed graph we separate in-degree, the edges arriving, and out-degree, the edges leaving.`,
      },
    },
    {
      title: { id: "Adjacency list", en: "Adjacency list" },
      body: {
        id: `Cara paling umum menyimpan graph adalah adjacency list: untuk setiap vertex, simpan daftar neighbornya. Di program ini \`graph[u]\` adalah daftar neighbor vertex \`u\`.

Baris 2 membuat empat daftar kosong, supaya vertex tanpa edge tetap ada. Baris 4 dan 5 mencatat satu edge dua kali, karena edge tidak berarah. Untuk edge berarah, cukup baris 4.

Hasilnya, daftar vertex 0 berisi 1 dan 2, sedangkan daftar vertex 3 kosong.`,
        en: `The most common way to store a graph is an adjacency list: for every vertex, keep the list of its neighbors. In this program \`graph[u]\` is the neighbor list of vertex \`u\`.

Line 2 creates four empty lists, so a vertex without edges still exists. Lines 4 and 5 record one edge twice, because the edge is undirected. For a directed edge, line 4 is enough.

As a result, the list of vertex 0 holds 1 and 2, while the list of vertex 3 is empty.`,
      },
      code: `const edges = [[0, 1], [0, 2]];
const graph: number[][] = [[], [], [], []];
for (const [u, v] of edges) {
  graph[u].push(v);
  graph[v].push(u);
}
console.log(graph);`,
    },
    {
      title: { id: "Adjacency matrix", en: "Adjacency matrix" },
      body: {
        id: `Cara lain adalah matrix berukuran V kali V, dengan V sebagai jumlah vertex. Sel baris \`u\` kolom \`v\` bernilai 1 jika ada edge.

Matrix menjawab "apakah u terhubung ke v" dalam O(1), tetapi memakai memori O(V²) walaupun edge-nya sedikit. Adjacency list memakai memori O(V + E), dengan E sebagai jumlah edge. Membaca semua neighbor \`u\` hanya butuh sebanyak degree-nya, sedangkan pada matrix butuh V langkah.

Karena banyak graph nyata jarang edge-nya, kita biasanya memakai adjacency list.`,
        en: `Another way is a matrix of size V by V, where V is the number of vertices. The cell in row \`u\`, column \`v\` is 1 when there is an edge.

A matrix answers "is u connected to v" in O(1), but uses O(V²) memory even with few edges. An adjacency list uses O(V + E) memory, where E is the number of edges. Reading all neighbors of \`u\` takes only as long as its degree, while a matrix needs V steps.

Since many real graphs have few edges, we usually use an adjacency list.`,
      },
    },
    {
      title: { id: "Checklist", en: "Checklist" },
      body: {
        id: `Sebelum menulis kode, pastikan: berarah atau tidak, berbobot atau tidak, nomor vertex mulai dari mana, dan apakah ada vertex tanpa edge. Lupa mencatat arah balik adalah kesalahan paling sering pada graph tidak berarah.

Coba gambar graph kecil di kertas, lalu tulis adjacency list-nya dengan tangan. Hitung panjang semua daftar. Pada graph tidak berarah, totalnya harus dua kali jumlah edge.`,
        en: `Before writing code, make sure: directed or not, weighted or not, where vertex numbers start and whether some vertex has no edges. Forgetting the reverse direction is the most common mistake with undirected graphs.

Try drawing a small graph on paper, then write its adjacency list by hand. Add up the lengths of all lists. In an undirected graph, the total must be twice the number of edges.`,
      },
    },
  ],
};

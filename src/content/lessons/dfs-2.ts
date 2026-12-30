import type { Lesson } from "../types";

export const dfs2: Lesson = {
  level: "dfs-2",
  sections: [
    {
      title: { id: "Pulau-pulau dalam graph", en: "Islands inside a graph" },
      body: {
        id: `Bayangkan gugusan pulau. Di satu pulau kamu bisa berjalan ke mana saja, tetapi tidak ada jembatan ke pulau lain. Pada graph tidak berarah, setiap pulau seperti itu disebut connected component.

Satu DFS menandai tepat satu component. Jadi loop semua vertex, dan setiap kali bertemu vertex yang belum ditandai, tambah hitungan lalu jalankan DFS dari sana. Totalnya tetap O(V + E).`,
        en: `Imagine a group of islands. On one island you can walk anywhere, but no bridge leads to another. In an undirected graph, each such island is called a connected component.

One DFS marks exactly one component. So loop over all vertices, and every time you meet an unmarked one, add to the count and run a DFS from there. The total is still O(V + E).`,
      },
    },
    {
      title: { id: "Menghitung component", en: "Counting components" },
      body: {
        id: `Di program ini ada empat vertex. DFS dari 0 menandai 0 dan 1. Vertex 1 dilewati. Vertex 2 belum ditandai, jadi hitungan bertambah dan 2 serta 3 ditandai. Hasilnya 2.`,
        en: `This program has four vertices. The DFS from 0 marks 0 and 1. Vertex 1 is skipped. Vertex 2 is not marked, so the count goes up and 2 and 3 are marked. The result is 2.`,
      },
      code: `const graph = [[1], [0], [3], [2]];
const seen = new Set<number>();
function visit(u: number): void {
  seen.add(u);
  for (const v of graph[u]) if (!seen.has(v)) visit(v);
}
let count = 0;
for (let u = 0; u < graph.length; u++) {
  if (!seen.has(u)) count++, visit(u);
}
console.log(count);`,
    },
    {
      title: { id: "Cycle pada graph tidak berarah", en: "Cycles in undirected graphs" },
      body: {
        id: `Edge tidak berarah tercatat dua arah. Dari \`v\` kamu selalu melihat vertex asalmu, dan itu bukan cycle. Kirim vertex asal sebagai parameter \`parent\`.

Kalau kamu melihat neighbor yang sudah ditandai dan bukan \`parent\`, ada cycle. Ini berlaku untuk graph tanpa edge ganda.`,
        en: `An undirected edge is recorded in both directions. From \`v\` you always see the vertex you came from, and that is not a cycle. Pass that vertex as a parameter named \`parent\`.

If you see a marked neighbor that is not \`parent\`, there is a cycle. This holds for graphs without repeated edges.`,
      },
    },
    {
      title: { id: "Cycle pada graph berarah", en: "Cycles in directed graphs" },
      body: {
        id: `Pada graph berarah, pernah dikunjungi saja belum cukup. Pada edge 0→1, 0→2, 1→2, vertex 2 dicapai dua kali tanpa ada jalan kembali.

Pakai tiga status. 0 berarti belum, 1 berarti aktif di call stack, 2 berarti selesai. Ubah menjadi 1 saat masuk dan 2 saat keluar. Edge ke vertex berstatus 1 berarti jalurmu kembali ke dirinya sendiri: cycle. Edge ke vertex berstatus 2 aman.`,
        en: `In a directed graph, having visited a vertex is not enough. With the edges 0→1, 0→2, 1→2, vertex 2 is reached twice with no way back.

Use three states. 0 means new, 1 means active on the call stack, 2 means finished. Set 1 on entry and 2 on exit. An edge to a vertex in state 1 means your path returns to itself: a cycle. An edge to a vertex in state 2 is safe.`,
      },
    },
    {
      title: { id: "Checklist", en: "Checklist" },
      body: {
        id: `Berarah atau tidak? Itu menentukan cara mendeteksi cycle. Sudahkah DFS dimulai dari setiap vertex yang belum ditandai? Sudahkah status diubah menjadi selesai sebelum \`return\`? Uji graph kosong, vertex terpisah, edge ke diri sendiri, dan cycle yang jauh dari vertex 0.

Untuk melacak cycle pada graph berarah, tulis array status setelah setiap masuk dan keluar. Vertex berstatus 1 selalu membentuk satu jalur dari awal DFS sampai posisimu sekarang.

Itu sebabnya edge ke vertex berstatus 1 pasti menutup lingkaran. Kalau kamu lupa mengubah status menjadi 2, cabang lain yang bertemu di vertex yang sama akan salah dilaporkan sebagai cycle. Coba buktikan sendiri dengan empat vertex berbentuk belah ketupat.`,
        en: `Directed or not? That decides how to detect a cycle. Is a DFS started from every unmarked vertex? Is the state set to finished before \`return\`? Test an empty graph, isolated vertices, an edge to itself and a cycle far from vertex 0.

To trace a cycle search on a directed graph, write down the state array after every entry and exit. The vertices in state 1 always form one path from the start of the DFS to where you are now.

That is why an edge to a vertex in state 1 surely closes a loop. If you forget to set the state to 2, two branches meeting at the same vertex are wrongly reported as a cycle. Try it yourself with four vertices shaped like a diamond.`,
      },
    },
  ],
};

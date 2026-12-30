import type { Lesson } from "../types";

export const dfs1: Lesson = {
  level: "dfs-1",
  sections: [
    {
      title: { id: "Masuk sedalam mungkin", en: "Go as deep as you can" },
      body: {
        id: `Bayangkan menjelajahi labirin sambil memegang tali. Kamu memilih satu lorong dan terus maju. Saat buntu, kamu mengikuti tali mundur ke persimpangan terakhir yang masih punya lorong baru.

Depth-First Search, atau DFS, bekerja seperti itu. Ia mengikuti satu neighbor sejauh mungkin, baru kembali untuk mencoba yang lain.`,
        en: `Imagine exploring a maze while holding a string. You pick one corridor and keep going. At a dead end you follow the string back to the last junction that still has a new corridor.

Depth-First Search, or DFS, works like that. It follows one neighbor as far as possible, and only then returns to try another.`,
      },
    },
    {
      title: { id: "DFS dengan rekursi", en: "DFS with recursion" },
      body: {
        id: `Rekursi cocok untuk DFS, karena call stack berperan sebagai tali. Setiap panggilan menandai vertexnya di \`seen\`, lalu memanggil dirinya untuk setiap neighbor yang belum ditandai.

Di program ini urutan masuknya 0, 1, 3, 2. Setelah 3 tidak punya neighbor, panggilannya selesai, lalu panggilan 1 selesai. Baru panggilan 0 melanjutkan loop ke neighbor 2. Vertex 2 melihat 3, tetapi 3 sudah ditandai.`,
        en: `Recursion fits DFS, because the call stack plays the role of the string. Each call marks its vertex in \`seen\`, then calls itself for every neighbor not marked yet.

In this program the order of entry is 0, 1, 3, 2. Since 3 has no neighbors, its call ends, then the call for 1 ends. Only then does the call for 0 move on to neighbor 2. Vertex 2 sees 3, but 3 is already marked.`,
      },
      code: `const graph = [[1, 2], [3], [3], []];
const seen = new Set<number>();
function visit(u: number): void {
  seen.add(u);
  console.log(u);
  for (const v of graph[u]) {
    if (!seen.has(v)) visit(v);
  }
}
visit(0);`,
    },
    {
      title: { id: "DFS dengan stack sendiri", en: "DFS with your own stack" },
      body: {
        id: `Rekursi punya batas kedalaman. Untuk graph yang sangat panjang, pakai array sebagai stack: ambil dengan \`pop\`, lewati yang sudah ditandai, tandai, lalu \`push\` semua neighbornya.

Karena yang terakhir masuk keluar pertama, neighbor terakhir diproses lebih dulu. Urutannya bisa berbeda dari versi rekursif, dan keduanya tetap DFS yang sah.`,
        en: `Recursion has a depth limit. For a very long graph, use an array as a stack: take with \`pop\`, skip what is marked, mark it, then \`push\` all its neighbors.

Since the last one in comes out first, the last neighbor is processed first. The order can differ from the recursive version, and both are still valid DFS.`,
      },
    },
    {
      title: { id: "Biaya dan kegunaan", en: "Cost and uses" },
      body: {
        id: `Setiap vertex ditandai sekali dan setiap daftar neighbor dibaca sekali, jadi waktunya O(V + E). Memorinya O(V) untuk \`seen\` dan call stack. Versi dengan stack sendiri bisa menyimpan sampai sebanyak edge.

DFS cocok untuk menjawab apakah tujuan bisa dicapai. Jalur yang ditemukannya tidak dijamin terpendek. Untuk langkah paling sedikit, pakai BFS.`,
        en: `Every vertex is marked once and every neighbor list is read once, so the time is O(V + E). The memory is O(V) for \`seen\` and the call stack. The version with its own stack can hold as many entries as there are edges.

DFS is good for answering whether a goal can be reached. The path it finds is not promised to be the shortest. For the fewest steps, use BFS.`,
      },
    },
    {
      title: { id: "Kesalahan umum", en: "Common mistakes" },
      body: {
        id: `Lupa \`seen\`, sehingga cycle membuat rekursi tidak berhenti. Membuat \`seen\` baru di setiap panggilan. Tidak meneruskan hasil \`return\` dari panggilan rekursif. Mengira DFS dari satu titik mencapai seluruh graph.

Untuk melacak DFS rekursif, tulis call stack seperti tumpukan kartu. Setiap panggilan menambah satu kartu berisi vertex dan posisi loop-nya. Saat loop habis, kartu teratas diambil dan kartu di bawahnya melanjutkan dari posisi yang tersimpan.

Perhatikan juga kapan hasil dicatat. Mencatat saat masuk dan mencatat saat keluar menghasilkan urutan yang berbeda. Tentukan mana yang diminta soal sebelum menulis kode. Lalu cek hasilnya dengan graph kecil yang punya cycle.`,
        en: `Forgetting \`seen\`, so a cycle makes the recursion never stop. Creating a new \`seen\` in every call. Not passing on the \`return\` value of a recursive call. Assuming a DFS from one point reaches the whole graph.

To trace a recursive DFS, write the call stack like a pile of cards. Each call adds one card holding the vertex and its loop position. When the loop is done, the top card is removed and the card below continues from its saved position.

Also watch when a result is recorded. Recording on entry and recording on exit give different orders. Decide which one the task asks for before you write code. Then check the result on a small graph with a cycle.`,
      },
    },
  ],
};

import type { Lesson } from "../types";

export const bfs1: Lesson = {
  level: "bfs-1",
  sections: [
    {
      title: { id: "Menyebar lapis demi lapis", en: "Spreading layer by layer" },
      body: {
        id: `Bayangkan batu jatuh ke kolam. Riaknya menyebar berlingkar: yang dekat tersentuh lebih dulu, yang jauh belakangan.

Breadth-First Search, atau BFS, menjelajahi graph seperti itu. Ia mengunjungi vertex awal, lalu semua neighbornya, lalu neighbor dari neighbor itu, dan seterusnya. Setiap lapisan disebut level. Level adalah jumlah edge paling sedikit dari vertex awal.

Level order pada binary tree adalah BFS yang dimulai dari root.`,
        en: `Imagine a stone falling into a pond. The ripples spread in rings: what is near is touched first, what is far comes later.

Breadth-First Search, or BFS, explores a graph like that. It visits the start vertex, then all its neighbors, then the neighbors of those, and so on. Each layer is called a level. A level is the fewest number of edges from the start.

Level order on a binary tree is BFS started at the root.`,
      },
    },
    {
      title: { id: "Queue dan visited", en: "Queue and visited" },
      body: {
        id: `BFS memakai queue, sehingga yang ditemukan lebih dulu juga diproses lebih dulu. \`shift\` pada array biayanya sebesar panjang array, jadi kita simpan indeks \`head\` yang hanya maju.

Graph boleh punya cycle, jadi kita butuh catatan \`seen\`. Tandai vertex saat ia masuk queue. Kalau ditandai saat keluar, vertex yang sama bisa mengantre dua kali.`,
        en: `BFS uses a queue, so what is found first is also processed first. \`shift\` on an array costs as much as its length, so we keep an index \`head\` that only moves forward.

A graph may have cycles, so we need a record called \`seen\`. Mark a vertex when it enters the queue. If it is marked when it leaves, the same vertex can queue up twice.`,
      },
    },
    {
      title: { id: "Trace satu graph", en: "Tracing one graph" },
      body: {
        id: `Mulai dari 0, queue berisi [0]. Memproses 0 menambahkan 1 dan 2, sehingga queue menjadi [0, 1, 2]. Memproses 1 menambahkan 3.

Lalu giliran 2. Neighbornya 3 sudah ditandai, jadi dilewati. Memproses 3 tidak menambah apa pun. Saat \`head\` sama dengan panjang queue, loop selesai dan baris 10 mencetak urutannya: 0, 1, 2, 3.`,
        en: `Starting at 0, the queue is [0]. Processing 0 adds 1 and 2, so the queue becomes [0, 1, 2]. Processing 1 adds 3.

Then it is the turn of 2. Its neighbor 3 is already marked, so it is skipped. Processing 3 adds nothing. When \`head\` equals the queue length, the loop ends and line 10 prints the order: 0, 1, 2, 3.`,
      },
      code: `const graph = [[1, 2], [3], [3], []];
const seen = new Set([0]);
const queue = [0];
for (let head = 0; head < queue.length; head++) {
  for (const v of graph[queue[head]]) {
    if (!seen.has(v)) seen.add(v), queue.push(v);
  }
}
console.log("order");
console.log(queue);`,
    },
    {
      title: { id: "Biaya", en: "Cost" },
      body: {
        id: `Setiap vertex yang tercapai masuk queue paling banyak sekali, dan daftar neighbornya dibaca sekali. Waktunya O(V + E), dengan V jumlah vertex dan E jumlah edge. Memori tambahan untuk queue dan \`seen\` adalah O(V).`,
        en: `Every reached vertex enters the queue at most once, and its neighbor list is read once. The time is O(V + E), with V vertices and E edges. The extra memory for the queue and \`seen\` is O(V).`,
      },
    },
    {
      title: { id: "Kesalahan umum", en: "Common mistakes" },
      body: {
        id: `Lupa menandai vertex awal. Menandai terlalu lambat. Memakai stack sebagai ganti queue, yang mengubah urutannya menjadi penjelajahan ke dalam. Mengira BFS mencapai semua vertex, padahal hanya yang terhubung dari titik awal. Ingat juga bahwa urutan neighbor menentukan urutan di dalam satu level.

Cara berlatih yang baik adalah menulis dua hal di setiap langkah: isi \`queue\` dan isi \`seen\`. Garisi posisi \`head\` supaya terlihat mana yang sudah diproses dan mana yang masih menunggu.

Uji kodemu dengan graph berisi satu vertex, graph dengan cycle, dan graph yang punya bagian terpisah. Ketiganya cepat menunjukkan kesalahan pada catatan visited. Kalau sebuah vertex muncul dua kali di hasil, periksa kapan kamu menandainya.`,
        en: `Forgetting to mark the start vertex. Marking too late. Using a stack instead of a queue, which turns the order into a depth first walk. Assuming BFS reaches every vertex, while it reaches only those connected from the start. Remember too that neighbor order decides the order inside a level.

A good way to practice is to write two things at every step: the contents of \`queue\` and of \`seen\`. Mark where \`head\` is, so you can tell what has been processed and what is still waiting.

Test your code with a graph of one vertex, a graph with a cycle and a graph with a separate part. These three quickly expose mistakes in the visited record. If a vertex shows up twice in the result, check when you mark it.`,
      },
    },
  ],
};

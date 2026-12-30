import type { Lesson } from "../types";

export const topologicalSort1: Lesson = {
  level: "topological-sort-1",
  sections: [
    {
      title: { id: "Urutan yang menghormati syarat", en: "An order that respects prerequisites" },
      body: {
        id: "Saat berpakaian, kaus kaki harus dipakai sebelum sepatu, dan kemeja sebelum jaket. Kamu bebas memilih urutan lain asalkan syarat itu dipenuhi.\n\nTopological sort melakukan hal yang sama pada graph berarah. Edge `x -> y` berarti x harus muncul sebelum y. Hasilnya adalah daftar semua node yang menghormati setiap edge.\n\nSering ada lebih dari satu urutan yang valid. Tetapi kalau ada cycle, misalnya A menunggu B dan B menunggu A, tidak ada urutan sama sekali. Karena itu topological sort hanya berlaku untuk graph berarah tanpa cycle, disebut DAG.",
        en: "When you get dressed, socks go on before shoes, and the shirt before the jacket. You are free to choose any other order as long as those rules hold.\n\nTopological sort does the same on a directed graph. An edge `x -> y` means x must appear before y. The result is a list of all nodes that respects every edge.\n\nOften more than one order is valid. But with a cycle, say A waits for B and B waits for A, there is no order at all. That is why topological sort only works on directed graphs without cycles, called DAGs.",
      },
    },
    {
      title: { id: "Algoritma Kahn", en: "Kahn's algorithm" },
      body: {
        id: "Indegree adalah jumlah edge yang masuk ke sebuah node, atau jumlah syarat yang belum dipenuhi. Node dengan indegree 0 boleh langsung diambil.\n\nMasukkan semua node seperti itu ke queue. Ambil satu dari depan, masukkan ke hasil, lalu kurangi indegree setiap tetangganya. Tetangga yang menjadi 0 masuk ke queue.\n\nDi program ini edge-nya 0 ke 2, 1 ke 2, dan 2 ke 3. Awalnya queue berisi 0 dan 1. Setelah 0 diproses, indegree node 2 tinggal 1. Setelah 1 diproses, menjadi 0 sehingga 2 masuk queue, lalu 3. Outputnya `0 1 2 3`.",
        en: "The indegree is the number of edges coming into a node, or how many prerequisites are still unmet. A node with indegree 0 can be taken right away.\n\nPut all such nodes in a queue. Take one from the front, add it to the result, then lower the indegree of each neighbor. A neighbor that drops to 0 joins the queue.\n\nIn this program the edges are 0 to 2, 1 to 2, and 2 to 3. At first the queue holds 0 and 1. After 0 is processed, node 2 has indegree 1 left. After 1 is processed it becomes 0, so 2 joins the queue, then 3. The output is `0 1 2 3`.",
      },
      code: `const next = [[2], [2], [3], []];
const indegree = [0, 0, 2, 1];
const queue = [0, 1];
for (let head = 0; head < queue.length; head++) {
  for (const to of next[queue[head]]) {
    indegree[to]--;
    if (indegree[to] === 0) queue.push(to);
  }
}
console.log(queue.join(" "));`,
    },
    {
      title: { id: "Cycle dan biaya", en: "Cycles and cost" },
      body: {
        id: "Kalau ada cycle, node di dalamnya saling menunggu. Indegree-nya tidak pernah menjadi 0, jadi mereka tidak masuk queue. Cukup bandingkan panjang hasil dengan jumlah node. Kalau lebih pendek, ada cycle.\n\nDengan V node dan E edge, setiap node masuk queue sekali dan setiap edge diperiksa sekali. Waktunya `O(V + E)`. Memori tambahannya `O(V)` untuk indegree dan queue, di luar daftar tetangga.\n\nDi program ini queue dibaca memakai index `head`, bukan `shift`, karena `shift` menggeser semua elemen.",
        en: "With a cycle, the nodes in it wait for each other. Their indegree never reaches 0, so they never join the queue. Just compare the length of the result with the number of nodes. If it is shorter, there is a cycle.\n\nWith V nodes and E edges, every node enters the queue once and every edge is checked once. The time is `O(V + E)`. The extra memory is `O(V)` for the indegrees and queue, not counting the neighbor lists.\n\nThe program reads the queue with an index `head` instead of `shift`, because `shift` moves every element.",
      },
    },
    {
      title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
      body: {
        id: "Kesalahan umum: membalik arah edge, menaikkan indegree node asal, lupa memasukkan semua node awal, dan menganggap hanya ada satu jawaban.\n\nChecklist: tentukan arti arah edge, hitung indegree, isi queue dengan yang bernilai 0, proses sampai habis, lalu periksa panjang hasil.",
        en: "Common mistakes: reversing the edge direction, raising the indegree of the source, forgetting some starting nodes, and assuming there is only one answer.\n\nChecklist: decide what the edge direction means, count indegrees, fill the queue with the zeros, process until it is empty, then check the length of the result.",
      },
    },
    {
      title: { id: "Coba sendiri", en: "Try it yourself" },
      body: {
        id: "Coba dengan edge `A -> C`, `B -> C`, dan `C -> D`. Indegree-nya: A 0, B 0, C 2, dan D 1. Queue awal berisi A dan B. Setelah A diambil, C masih menunggu B. Setelah B diambil, C bebas, lalu D. Urutan B, A, C, D juga valid, karena A dan B tidak saling bergantung.",
        en: "Try it with the edges `A -> C`, `B -> C` and `C -> D`. The indegrees are: A 0, B 0, C 2 and D 1. The queue starts with A and B. After A is taken, C still waits for B. After B is taken, C is free, then D. The order B, A, C, D is valid too, because A and B do not depend on each other.",
      },
    },
  ],
};

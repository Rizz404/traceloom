import type { Lesson } from "../types";

export const mixedProblems2: Lesson = {
  level: "mixed-problems-2",
  sections: [
    {
      title: { id: "Lihat bentuknya dulu", en: "See the shape first" },
      body: {
        id: "Peta kereta, silsilah keluarga, dan daftar tugas yang saling menunggu terlihat berbeda. Di baliknya, semuanya titik yang dihubungkan garis.\n\nSoal campuran di level ini memakai tree, graph, dan pencarian nilai terbaik. Mulailah dengan bertanya: apa titiknya, apa hubungannya, apakah hubungan itu satu arah, dan apakah tiap garis punya biaya? Tree adalah graph tanpa siklus dengan satu jalur antara dua node.",
        en: "A train map, a family tree and a list of tasks that wait for each other look different. Underneath, they are all points joined by lines.\n\nThe mixed problems in this level use trees, graphs and searches for a best value. Start by asking: what are the points, what connects them, is the connection one-way, and does each line have a cost? A tree is a connected graph without cycles, with one path between two nodes.",
      },
    },
    {
      title: { id: "Menjelajah atau mengoptimalkan", en: "Explore or optimize" },
      body: {
        id: "Kalau pertanyaannya tentang keterhubungan, DFS, BFS, atau union find bisa dipakai. Kalau tentang langkah paling sedikit tanpa bobot, pakai BFS. Kalau garisnya punya biaya tidak negatif, pakai Dijkstra. Kalau tugas punya prasyarat, pikirkan topological sort.\n\nUntuk mencari nilai terbaik dari banyak pilihan, periksa apakah submasalahnya berulang. Kalau ya, simpan hasilnya dengan memoization atau isi tabel. Greedy hanya dipakai kalau ada alasan jelas bahwa pilihan lokalnya aman.",
        en: "When the question is about connectivity, DFS, BFS or union find will do. For the fewest steps without weights, use BFS. When the lines have non-negative costs, use Dijkstra. When tasks have prerequisites, think of a topological sort.\n\nTo find the best value among many choices, check whether subproblems repeat. If they do, store their results with memoization or fill a table. Use greedy only when there is a clear reason why the local choice is safe.",
      },
    },
    {
      title: { id: "Telusuri satu contoh", en: "Trace one example" },
      body: {
        id: "Soalnya: ada anak tangga dengan biaya masing-masing. Kamu boleh naik 1 atau 2 anak tangga. Cari biaya termurah untuk berdiri di anak tangga terakhir, mulai dari yang pertama.\n\n`best[i]` berarti biaya termurah sampai anak tangga `i`. Baris 2 mengisi dua nilai awal, yaitu 4 dan 4 + 9 = 13. Baris 4 memilih yang lebih murah dari dua anak tangga sebelumnya. Untuk `i` = 2 hasilnya 4 + 2 = 6. Untuk `i` = 3 hasilnya 6 + 3 = 9. Program mencetak 9.",
        en: "The problem: each stair step has a cost. You may climb 1 or 2 steps. Find the cheapest cost to stand on the last step, starting on the first.\n\n`best[i]` means the cheapest cost to reach step `i`. Line 2 fills the two starting values, 4 and 4 + 9 = 13. Line 4 picks the cheaper of the two earlier steps. For `i` = 2 the result is 4 + 2 = 6. For `i` = 3 the result is 6 + 3 = 9. The program prints 9.",
      },
      code: `const cost = [4, 9, 2, 3];
const best = [cost[0], cost[0] + cost[1]];
for (let i = 2; i < cost.length; i++) {
  best.push(Math.min(best[i - 1], best[i - 2]) + cost[i]);
}
console.log(best[cost.length - 1]);`,
    },
    {
      title: { id: "Aturan kecil yang menentukan", en: "Small rules that decide" },
      body: {
        id: "Banyak jawaban salah berasal dari aturan yang tidak dibaca. Apakah tinggi tree dihitung dalam node atau edge? Apakah jalan dua arah? Apakah angka boleh negatif? Apakah graph bisa terpisah menjadi beberapa bagian?\n\nSebelum selesai, uji dengan input paling kecil, sebuah siklus, dan node yang tidak terhubung. Pada rekursi, pastikan base case tercapai.",
        en: "Many wrong answers come from a rule that was not read. Is tree height counted in nodes or edges? Are roads two-way? Can numbers be negative? Can the graph be split into several parts?\n\nBefore you finish, test the smallest input, a cycle and a node with no connections. In recursion, make sure the base case is reached.",
      },
    },
    {
      title: { id: "Daftar periksa", en: "Checklist" },
      body: {
        id: "Tulis dulu bentuk datanya, lalu pertanyaannya: terhubung, terpendek, terurut, atau terbaik. Pilih cara yang sesuai, sebutkan biayanya, dan telusuri contoh kecil dengan tangan. Catat isi queue, stack, atau tabel setelah setiap langkah. Kalau catatanmu berbeda dari program, baris pertama yang berbeda biasanya menunjukkan salah pahammu.",
        en: "First write down the shape of the data, then the question: connected, shortest, ordered or best. Pick a matching method, state its cost and trace a small example by hand. Note the contents of the queue, stack or table after every step. When your notes differ from the program, the first differing line usually shows your misunderstanding.",
      },
    },
  ],
};

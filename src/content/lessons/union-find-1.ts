import type { Lesson } from "../types";

export const unionFind1: Lesson = {
  level: "union-find-1",
  sections: [
    {
      title: { id: "Kelompok dengan satu ketua", en: "Groups with one leader" },
      body: {
        id: "Bayangkan beberapa klub. Setiap anggota hanya tahu satu atasan, dan ketua klub menunjuk dirinya sendiri. Untuk tahu apakah dua orang satu klub, keduanya naik sampai menemukan ketua, lalu membandingkan.\n\nUnion find menyimpan ini dalam satu array `parent`. Elemen `i` adalah root jika `parent[i] === i`. Awalnya setiap elemen menjadi root bagi dirinya sendiri, jadi ada `n` grup.\n\nAda dua operasi. `find` mencari root sebuah elemen. `union` menggabungkan dua grup dengan membuat satu root menunjuk root yang lain.",
        en: "Picture a few clubs. Each member only knows one person above them, and the club leader points at themselves. To learn whether two people share a club, both walk up to a leader and compare.\n\nUnion find stores this in one array, `parent`. Element `i` is a root if `parent[i] === i`. At first every element is its own root, so there are `n` groups.\n\nThere are two operations. `find` looks up the root of an element. `union` merges two groups by making one root point at the other.",
      },
    },
    {
      title: { id: "Contoh trace", en: "Worked trace" },
      body: {
        id: "Awalnya `parent` adalah `[0, 1, 2, 3]`.\n\nBaris 9 menggabungkan 0 dan 1. Root keduanya adalah diri sendiri, jadi `parent[0]` menjadi 1. Baris 10 membuat `parent[2]` menjadi 3.\n\nBaris 11 menggabungkan 0 dan 2. Root dari 0 adalah 1 dan root dari 2 adalah 3, sehingga `parent[1]` menjadi 3. Baris 12 mencetak `1,3,3,3`. Baris 13 mencetak 3.",
        en: "At first `parent` is `[0, 1, 2, 3]`.\n\nLine 9 merges 0 and 1. Each is its own root, so `parent[0]` becomes 1. Line 10 makes `parent[2]` equal to 3.\n\nLine 11 merges 0 and 2. The root of 0 is 1 and the root of 2 is 3, so `parent[1]` becomes 3. Line 12 prints `1,3,3,3`. Line 13 prints 3.",
      },
      code: `const parent = [0, 1, 2, 3];
function find(x: number): number {
  while (parent[x] !== x) x = parent[x];
  return x;
}
function union(a: number, b: number) {
  parent[find(a)] = find(b);
}
union(0, 1);
union(2, 3);
union(0, 2);
console.log(parent.join(","));
console.log(find(0));`,
    },
    {
      title: { id: "Membuat find cepat", en: "Making find fast" },
      body: {
        id: "Tanpa aturan tambahan, pohonnya bisa menjadi rantai panjang dan `find` memakan O(n).\n\nAda dua perbaikan. Union by size menempelkan pohon yang lebih kecil di bawah yang lebih besar, sehingga tinggi pohon paling banyak sekitar log n. Path compression memendekkan jalur saat `find` berjalan, dengan membuat node menunjuk lebih dekat ke root.\n\nDengan keduanya, biaya rata-rata per operasi hampir konstan.",
        en: "Without extra rules, the tree can turn into a long chain and `find` takes O(n).\n\nThere are two fixes. Union by size hangs the smaller tree under the larger one, so the height is at most about log n. Path compression shortens the path while `find` walks, by making nodes point closer to the root.\n\nWith both, the average cost per operation is almost constant.",
      },
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Kesalahan yang paling sering adalah menulis `parent[a] = b` tanpa mencari root. Itu bisa memutus `a` dari grup lamanya. Kesalahan kedua adalah membandingkan `parent[a]` dengan `parent[b]`, padahal yang harus dibandingkan adalah root.\n\nUnion find cocok saat hubungan terus ditambahkan dan kamu bertanya apakah dua hal sudah terhubung. Struktur ini tidak mendukung pemutusan hubungan dengan mudah, dan tidak memberi tahu jalur di antara dua elemen.\n\nSaat menelusuri dengan tangan, tulis dua baris: index dan isi `parent`. Gambar panah dari setiap elemen ke parent-nya. Elemen yang menunjuk dirinya sendiri adalah root, dan banyaknya root sama dengan banyaknya grup. Perbarui gambar setelah setiap `union`, termasuk saat tidak ada yang berubah karena kedua elemen sudah satu grup.",
        en: "The most common mistake is writing `parent[a] = b` without finding the roots. That can cut `a` off from its old group. The second mistake is comparing `parent[a]` with `parent[b]`, when the roots are what you must compare.\n\nUnion find fits when links keep being added and you ask whether two things are already connected. It does not support removing a link easily, and it does not tell you the path between two elements.\n\nWhen you trace by hand, write two rows: the index and the value in `parent`. Draw an arrow from each element to its parent. An element that points at itself is a root, and the number of roots equals the number of groups. Update the drawing after every `union`, including when nothing changes because both elements are already in one group.",
      },
    },
  ],
};

import type { LevelContent } from "../types";

const base = { version: 1, level: "union-find-1" };
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};

export const unionFind1: LevelContent = {
  lesson: {
    level: "union-find-1",
    sections: [
      {
        title: { id: "Kelompok dengan satu ketua", en: "Groups with one leader" },
        body: {
          id: "Bayangkan beberapa klub. Setiap anggota hanya tahu satu atasan, dan ketua klub menunjuk dirinya sendiri. Untuk tahu apakah dua orang satu klub, keduanya naik sampai menemukan ketua, lalu membandingkan.\n\nUnion find menyimpan ini dalam satu array `parent`. Elemen `i` adalah root jika `parent[i] == i`. Awalnya setiap elemen menjadi root bagi dirinya sendiri, jadi ada `n` grup. Array `int` baru berisi 0, jadi isi `parent[i] = i` dengan loop.\n\nAda dua operasi. `find` mencari root sebuah elemen. `union` menggabungkan dua grup dengan membuat satu root menunjuk root yang lain.",
          en: "Picture a few clubs. Each member only knows one person above them, and the club leader points at themselves. To learn whether two people share a club, both walk up to a leader and compare.\n\nUnion find stores this in one array, `parent`. Element `i` is a root if `parent[i] == i`. At first every element is its own root, so there are `n` groups. A new `int` array holds zeros, so set `parent[i] = i` with a loop.\n\nThere are two operations. `find` looks up the root of an element. `union` merges two groups by making one root point at the other.",
        },
      },
      {
        title: { id: "Contoh trace", en: "Worked trace" },
        body: {
          id: "Awalnya `parent` adalah `{0, 1, 2, 3}`.\n\nBaris 12 menggabungkan 1 dan 0. Root keduanya adalah diri sendiri, jadi `parent[1]` menjadi 0. Baris 13 membuat `parent[3]` menjadi 2.\n\nBaris 14 menggabungkan 1 dan 3. Root dari 1 adalah 0 dan root dari 3 adalah 2, sehingga `parent[0]` menjadi 2. Baris 15 mencetak `[2, 0, 2, 2]`. Baris 16 mencetak 2.",
          en: "At first `parent` is `{0, 1, 2, 3}`.\n\nLine 12 merges 1 and 0. Each is its own root, so `parent[1]` becomes 0. Line 13 makes `parent[3]` equal to 2.\n\nLine 14 merges 1 and 3. The root of 1 is 0 and the root of 3 is 2, so `parent[0]` becomes 2. Line 15 prints `[2, 0, 2, 2]`. Line 16 prints 2.",
        },
        code: `int[] parent = {0, 1, 2, 3};
int find(int x) {
    while (parent[x] != x) {
        x = parent[x];
    }
    return x;
}
void union(int a, int b) {
    parent[find(a)] = find(b);
}
void main() {
    union(1, 0);
    union(3, 2);
    union(1, 3);
    IO.println(Arrays.toString(parent));
    IO.println(find(1));
}`,
      },
      {
        title: { id: "Membuat find cepat", en: "Making find fast" },
        body: {
          id: "Tanpa aturan tambahan, pohonnya bisa menjadi rantai panjang dan `find` memakan `O(n)`.\n\nAda dua perbaikan. Union by size menempelkan pohon yang lebih kecil di bawah yang lebih besar, sehingga tinggi pohon paling banyak sekitar `log n`. Path compression memendekkan jalur saat `find` berjalan, dengan membuat node menunjuk lebih dekat ke root.\n\nDengan keduanya, biaya rata-rata per operasi dalam rangkaian panjang hampir konstan.",
          en: "Without extra rules, the tree can turn into a long chain and `find` takes `O(n)`.\n\nThere are two fixes. Union by size hangs the smaller tree under the larger one, so the height is at most about `log n`. Path compression shortens the path while `find` walks, by making nodes point closer to the root.\n\nWith both, the average cost per operation over a long series is almost constant.",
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
  },
  questions: [
    {
      ...base,
      id: "java-union-find-1-roots",
      prompt: predict,
      explanation: {
        id: "union menghubungkan root, bukan elemen yang disebut. Pada union(1, 4), root dari 1 adalah 2, jadi parent[2] menjadi 4 dan parent[1] tetap 2. Setelah itu 1, 2, 3, 4 punya root 4, sedangkan 0 dan 5 sendirian.",
        en: "union links roots, not the elements you name. In union(1, 4), the root of 1 is 2, so parent[2] becomes 4 and parent[1] stays 2. After that 1, 2, 3 and 4 have root 4, while 0 and 5 are alone.",
      },
      task: {
        type: "output",
        code: `int[] parent = {0, 1, 2, 3, 4, 5};

int find(int x) {
    while (parent[x] != x) {
        x = parent[x];
    }
    return x;
}

void union(int a, int b) {
    parent[find(a)] = find(b);
}

void main() {
    union(1, 2);
    union(3, 4);
    union(1, 4);
    IO.println(Arrays.toString(parent));
    IO.println(find(1) == find(3));
    IO.println(find(5) == find(1));
}`,
      },
    },
    {
      ...base,
      id: "java-union-find-1-read-parent",
      prompt: {
        id: "Sebuah union find menyimpan parent = {0, 0, 1, 4, 4, 2}. Elemen i adalah root jika parent[i] == i. Jawab dua pertanyaan ini.",
        en: "A union find stores parent = {0, 0, 1, 4, 4, 2}. Element i is a root if parent[i] == i. Answer these two questions.",
      },
      choices: [
        {
          prompt: { id: "Ada berapa grup?", en: "How many groups are there?" },
          options: [
            { id: "2", en: "2" },
            { id: "3", en: "3" },
            { id: "4", en: "4" },
            { id: "6", en: "6" },
          ],
        },
        {
          prompt: { id: "Apa root dari elemen 5?", en: "What is the root of element 5?" },
          options: [
            { id: "2", en: "2" },
            { id: "1", en: "1" },
            { id: "0", en: "0" },
            { id: "5", en: "5" },
          ],
        },
      ],
      explanation: {
        id: "Hanya 0 dan 4 yang menunjuk dirinya sendiri, jadi ada 2 grup. Dari 5 jalurnya 5, 2, 1, 0. Kesalahan umum adalah berhenti di parent langsung, yaitu 2.",
        en: "Only 0 and 4 point to themselves, so there are 2 groups. From 5 the path is 5, 2, 1, 0. The common mistake is to stop at the direct parent, 2.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "java-union-find-1-compression",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      explanation: {
        id: "Path compression membuat setiap node di jalur menunjuk langsung ke root. next menyimpan parent lama sebelum ditimpa. Tanpa next, jalur ke atas akan hilang.",
        en: "Path compression makes every node on the path point straight at the root. next keeps the old parent before it is overwritten. Without next, the way up would be lost.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] parent = {0, 0, 1, 2, 3, 4};
    int root = 5;
    while (parent[root] != root) {
        root = parent[root];
    }
    int x = 5;
    while (x != root) {
        int next = parent[x];
        parent[x] = root;
        x = next;
    }
    IO.println(Arrays.toString(parent));
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["x", "parent"] },
          { line: 11, visit: 2, variables: ["x", "parent"] },
          { line: 13, visit: 1, variables: ["root", "parent"] },
        ],
      },
    },
    {
      ...base,
      id: "java-union-find-1-merge-count",
      prompt: predict,
      explanation: {
        id: "union mengembalikan false jika kedua elemen sudah satu grup, misalnya pasangan (1, 0). Hanya union yang benar-benar menggabungkan yang mengurangi groups. Jadi tiga gabungan dari 6 grup menyisakan 3.",
        en: "union returns false when both elements are already in one group, as for the pair (1, 0). Only a union that really merges lowers groups. So three merges starting from 6 groups leave 3.",
      },
      task: {
        type: "output",
        code: `int[] parent = {0, 1, 2, 3, 4, 5};
int groups = 6;

int find(int x) {
    while (parent[x] != x) {
        x = parent[x];
    }
    return x;
}

boolean union(int a, int b) {
    int rootA = find(a);
    int rootB = find(b);
    if (rootA == rootB) {
        return false;
    }
    parent[rootB] = rootA;
    groups--;
    return true;
}

void main() {
    IO.println(union(0, 1));
    IO.println(union(2, 3));
    IO.println(union(1, 0));
    IO.println(union(3, 1));
    IO.println(groups + " " + find(1));
}`,
      },
    },
    {
      ...base,
      id: "java-union-find-1-chain-cost",
      prompt: {
        id: "work(n) membuat rantai: parent[i] = i - 1, lalu mencari root setiap elemen tanpa path compression. Hitung hanya pemanggilan IO.println(), yaitu satu per langkah naik. Berapa jumlahnya untuk n = 10, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "work(n) builds a chain, parent[i] = i - 1, then finds the root of every element without path compression. Count only the IO.println() calls, one per step up. How many are there for n = 10, what is the formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Elemen i butuh i langkah, jadi totalnya 0 + 1 + ... + (n - 1) = n(n - 1) / 2, yaitu 45 untuk n = 10. Rantai panjang adalah kasus buruk union find. Union by size dan path compression mencegahnya.",
        en: "Element i needs i steps, so the total is 0 + 1 + ... + (n - 1) = n(n - 1) / 2, which is 45 for n = 10. A long chain is the bad case of union find. Union by size and path compression prevent it.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[] parent = new int[n];
    for (int i = 1; i < n; i++) {
        parent[i] = i - 1;
    }
    for (int i = 0; i < n; i++) {
        int x = i;
        while (parent[x] != x) {
            IO.println("up " + x);
            x = parent[x];
        }
    }
}`,
        call: "work(n)",
        n: 10,
        formula: "n*(n-1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-union-find-1-count-groups",
      prompt: {
        id: "Ada n komputer bernomor 0 sampai n - 1. Setiap pasangan di links menghubungkan dua komputer dua arah. Tulis countGroups(n, links) yang mengembalikan banyaknya grup komputer yang saling terhubung, langsung atau lewat komputer lain. Pasangan bisa berulang, dan bisa menghubungkan komputer dengan dirinya sendiri. Jika n = 0, kembalikan 0.",
        en: "There are n computers numbered 0 to n - 1. Every pair in links connects two computers in both directions. Write countGroups(n, links), which returns how many groups of connected computers there are, directly or through other computers. Pairs can repeat, and a pair can link a computer to itself. If n = 0, return 0.",
      },
      starter: `int countGroups(int n, int[][] links) {
    return 0;
}`,
      solution: `int countGroups(int n, int[][] links) {
    int[] parent = new int[n];
    for (int i = 0; i < n; i++) {
        parent[i] = i;
    }
    int groups = n;
    for (int[] link : links) {
        int rootA = find(parent, link[0]);
        int rootB = find(parent, link[1]);
        if (rootA != rootB) {
            parent[rootA] = rootB;
            groups--;
        }
    }
    return groups;
}

int find(int[] parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}`,
      explanation: {
        id: "Mulai dengan n grup, lalu kurangi satu setiap kali dua root berbeda digabungkan. Mengurangi untuk setiap pasangan salah, karena pasangan berulang atau yang membentuk siklus tidak mengurangi jumlah grup.",
        en: "Start with n groups and subtract one each time two different roots are merged. Subtracting for every pair is wrong, because a repeated pair or one that closes a cycle does not lower the number of groups.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countGroups(5, new int[][]{{0, 1}, {2, 3}})", expected: "3" },
          { call: "countGroups(4, new int[][]{})", expected: "4" },
          { call: "countGroups(0, new int[][]{})", expected: "0", hidden: true },
          { call: "countGroups(1, new int[][]{{0, 0}})", expected: "1", hidden: true },
          { call: "countGroups(3, new int[][]{{0, 1}, {1, 2}, {2, 0}, {0, 1}})", expected: "1", hidden: true },
          { call: "countGroups(6, new int[][]{{0, 1}, {2, 3}, {1, 3}})", expected: "3", hidden: true },
        ],
      },
    },
  ],
};

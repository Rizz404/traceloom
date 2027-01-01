import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-union-find-1-naive-link",
      prompt: {
        id: "Fungsi link di program ini langsung mengisi parent[a] = b tanpa mencari root. Tulis semua output program.",
        en: "The link function in this program sets parent[a] = b without looking for roots. Write everything the program prints.",
      },
      ...varying(
        [4, 1, 1, 2],
        (int) => [int(0, 5), int(1, 5), int(1, 4), int(0, 2)],
        ([a, s, u, r]) => {
          const t = ((s - 1 + u) % 5) + 1;
          const b = (a + s) % 6;
          const c = (a + t) % 6;
          const pairs = [[a, b], [a, c], [b, c]];
          const asked = [...pairs.slice(r), ...pairs.slice(0, r)];
          return {
            explanation: {
              id: `link(${a}, ${c}) menimpa parent[${a}], jadi hubungan ${a} ke ${b} hilang. Hanya ${a} dan ${c} yang masih satu grup. union yang benar menghubungkan root, sehingga ketiganya tetap bersama.`,
              en: `link(${a}, ${c}) overwrites parent[${a}], so the link from ${a} to ${b} is gone. Only ${a} and ${c} are still in one group. A correct union links roots, so all three stay together.`,
            },
            task: { type: "output", code: `int[] parent = {0, 1, 2, 3, 4, 5};

int find(int x) {
    while (parent[x] != x) {
        x = parent[x];
    }
    return x;
}

void link(int a, int b) {
    parent[a] = b;
}

void main() {
    link(${a}, ${b});
    link(${a}, ${c});
    IO.println(Arrays.toString(parent));
${asked.map(([x, y]) => `    IO.println(find(${x}) == find(${y}));`).join("\n")}
}` },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-union-find-1-compare-parents",
      prompt: {
        id: "Program ini membandingkan dua cara memeriksa satu grup: parent langsung dan root. Tulis semua output program.",
        en: "This program compares two ways to check for one group: the direct parent and the root. Write everything the program prints.",
      },
      ...varying(
        [2, 2, 1, 2],
        (int) => [int(0, 5), int(1, 5), int(1, 4), int(0, 2)],
        ([a, s, u, r]) => {
          const t = ((s - 1 + u) % 5) + 1;
          const b = (a + s) % 6;
          const c = (a + t) % 6;
          const d = [0, 1, 2, 3, 4, 5].find((x) => x !== a && x !== b && x !== c)!;
          const pairs = [[a, b], [b, d], [a, d]];
          const asked = [...pairs.slice(r), ...pairs.slice(0, r)];
          return {
            explanation: {
              id: `Hasilnya ${a} menunjuk ${b}, sedangkan ${b} dan ${d} menunjuk ${c}. Semuanya satu grup. Parent ${a} berbeda dengan parent ${b} dan ${d}, jadi membandingkan parent memberi jawaban salah. Hanya untuk ${b} dan ${d} parent-nya kebetulan sama.`,
              en: `As a result ${a} points at ${b}, while ${b} and ${d} point at ${c}. All are in one group. The parent of ${a} differs from the parent of ${b} and ${d}, so comparing parents gives the wrong answer. Only ${b} and ${d} happen to share a parent.`,
            },
            task: { type: "output", code: `int[] parent = {0, 1, 2, 3, 4, 5};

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
    union(${a}, ${b});
    union(${b}, ${c});
    union(${d}, ${c});
    IO.println(Arrays.toString(parent));
${asked.map(([x, y]) => `    IO.println((parent[${x}] == parent[${y}]) + " " + (find(${x}) == find(${y})));`).join("\n")}
}` },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-union-find-1-find-effect",
      prompt: {
        id: "find di program ini rekursif dan melakukan path compression penuh. Tulis semua output program.",
        en: "find in this program is recursive and does full path compression. Write everything the program prints.",
      },
      ...varying(
        [1, 3],
        (int) => [int(0, 6), int(1, 6)],
        ([k, m]) => {
          const at = (i: number) => (i * m + k) % 7;
          const start = [0, 0, 0, 0, 0, 0, 0];
          [0, 0, 1, 2, 2, 4, 6].forEach((p, i) => (start[at(i)] = at(p)));
          return {
            explanation: {
              id: `find(${at(3)}) hanya mengubah node di jalurnya sendiri, jadi ${at(4)} masih menunjuk ${at(2)} dan ${at(5)} masih menunjuk ${at(4)}. find(${at(5)}) baru memindahkan keduanya langsung ke root ${at(0)}. Path compression tidak menyentuh cabang lain.`,
              en: `find(${at(3)}) only changes the nodes on its own path, so ${at(4)} still points at ${at(2)} and ${at(5)} still points at ${at(4)}. find(${at(5)}) then moves both straight under the root ${at(0)}. Path compression does not touch other branches.`,
            },
            task: { type: "output", code: `int[] parent = {${start.join(", ")}};

int find(int x) {
    if (parent[x] != x) {
        parent[x] = find(parent[x]);
    }
    return parent[x];
}

void main() {
    IO.println(find(${at(3)}));
    IO.println(Arrays.toString(parent));
    IO.println(find(${at(5)}));
    IO.println(Arrays.toString(parent));
}` },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-union-find-1-halving",
      prompt: {
        id: "find ini memakai path halving: setiap node yang dikunjungi dibuat menunjuk kakeknya, lalu x melompat ke sana. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "This find uses path halving: every visited node is made to point at its grandparent, then x jumps there. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [3, 5],
        (int) => [int(0, 6), int(1, 6)],
        ([k, m]) => {
          const at = (i: number) => (i * m + k) % 7;
          const start = [0, 0, 0, 0, 0, 0, 0];
          [0, 0, 1, 2, 3, 4, 5].forEach((p, i) => (start[at(i)] = at(p)));
          return {
            explanation: {
              id: `x melompat dua tingkat setiap putaran: ${at(6)}, ${at(4)}, ${at(2)}, lalu root ${at(0)}. Node yang dilompati, seperti ${at(5)}, tidak berubah. Jalurnya menjadi lebih pendek, tetapi tidak semua node menunjuk langsung ke root.`,
              en: `x jumps two levels in every turn: ${at(6)}, ${at(4)}, ${at(2)}, then the root ${at(0)}. A node that is jumped over, such as ${at(5)}, does not change. The path gets shorter, but not every node points straight at the root.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] parent = {${start.join(", ")}};
    int x = ${at(6)};
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    IO.println(Arrays.toString(parent));
}`,
              checkpoints: [
                { line: 6, visit: 1, variables: ["x", "parent"] },
                { line: 6, visit: 2, variables: ["x", "parent"] },
                { line: 8, visit: 1, variables: ["parent"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-union-find-1-by-size",
      prompt: {
        id: "Union by size: root dengan grup lebih kecil digantung di bawah root grup lebih besar. Jika sama besar, root elemen pertama pada pasangan yang menang. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Union by size: the root of the smaller group hangs under the root of the larger one. When the sizes are equal, the root of the first element of the pair wins. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [3, 2],
        (int) => [int(0, 6), int(1, 6)],
        ([k, m]) => {
          const at = (i: number) => (i * m + k) % 7;
          const links = [[0, 1], [2, 3], [4, 3], [1, 3], [0, 4]].map(([x, y]) => [at(x), at(y)]);
          return {
            explanation: {
              id: `Pada (${at(4)}, ${at(3)}) grup ${at(4)} lebih kecil, jadi ${at(4)} digantung di bawah ${at(2)} walaupun ia ditulis pertama. Pada (${at(1)}, ${at(3)}) yang digantung adalah root ${at(0)}, bukan ${at(1)}. Pasangan terakhir sudah satu grup, jadi total tetap 5.`,
              en: `For (${at(4)}, ${at(3)}) the group of ${at(4)} is smaller, so ${at(4)} hangs under ${at(2)} although it is written first. For (${at(1)}, ${at(3)}) the root ${at(0)} is moved, not ${at(1)}. The last pair is already in one group, so total stays 5.`,
            },
            task: {
              type: "trace",
              code: `int[] parent = {0, 1, 2, 3, 4, 5, 6};
int[] size = {1, 1, 1, 1, 1, 1, 1};

int find(int x) {
    while (parent[x] != x) {
        x = parent[x];
    }
    return x;
}

void main() {
    int[][] links = {${links.map(([x, y]) => `{${x}, ${y}}`).join(", ")}};
    for (int[] link : links) {
        int big = find(link[0]);
        int small = find(link[1]);
        if (big != small) {
            if (size[big] < size[small]) {
                int t = big;
                big = small;
                small = t;
            }
            parent[small] = big;
            size[big] += size[small];
        }
        int total = size[big];
    }
}`,
              checkpoints: [
                { line: 25, visit: 3, variables: ["total", "parent"] },
                { line: 25, visit: 4, variables: ["total", "parent"] },
                { line: 25, visit: 5, variables: ["total", "parent"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-union-find-1-height",
      prompt: {
        id: "Ada 8 elemen yang awalnya sendiri-sendiri, lalu dipanggil union dengan urutan paling buruk. Tidak ada path compression. Tinggi pohon adalah banyaknya langkah naik dari node terdalam ke root. Berapa tinggi terbesar yang bisa terjadi?",
        en: "There are 8 elements, each alone at first, then union is called in the worst possible order. There is no path compression. The height of a tree is the number of steps up from the deepest node to the root. What is the largest height that can happen?",
      },
      choices: [
        {
          prompt: {
            id: "union hanya menjalankan parent[find(a)] = find(b)",
            en: "union only runs parent[find(a)] = find(b)",
          },
          options: [
            { id: "8", en: "8" },
            { id: "3", en: "3" },
            { id: "7", en: "7" },
            { id: "4", en: "4" },
          ],
        },
        {
          prompt: {
            id: "union by size: pohon yang lebih kecil digantung di bawah yang lebih besar",
            en: "union by size: the smaller tree hangs under the larger one",
          },
          options: [
            { id: "3", en: "3" },
            { id: "4", en: "4" },
            { id: "7", en: "7" },
            { id: "1", en: "1" },
          ],
        },
      ],
      explanation: {
        id: "Tanpa aturan, setiap union bisa menambah satu tingkat sehingga jadi rantai setinggi 7. Dengan union by size, sebuah node baru turun satu tingkat kalau ukuran grupnya paling sedikit menjadi dua kali lipat. Itu hanya bisa terjadi 3 kali sampai 8.",
        en: "Without a rule, every union can add one level, which gives a chain of height 7. With union by size, a node only moves one level down when its group at least doubles. That can happen only 3 times before reaching 8.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-union-find-1-fits",
      prompt: {
        id: "Jawab dua pertanyaan tentang union find ini.",
        en: "Answer these two questions about union find.",
      },
      choices: [
        {
          prompt: {
            id: "Tugas mana yang paling cocok?",
            en: "Which task fits best?",
          },
          options: [
            { id: "Menghitung jalan paling sedikit dari satu pulau ke pulau lain", en: "Counting the fewest roads from one island to another" },
            { id: "Jembatan sering roboh, lalu ditanya apakah dua pulau masih terhubung", en: "Bridges often collapse, then you are asked whether two islands are still connected" },
            { id: "Jembatan baru terus dibangun, dan sering ditanya apakah dua pulau sudah terhubung", en: "New bridges keep being built, and you are often asked whether two islands are connected" },
          ],
        },
        {
          prompt: {
            id: "a dan b sudah satu grup. Apa akibat parent[find(a)] = find(b)?",
            en: "a and b are already in one group. What does parent[find(a)] = find(b) do?",
          },
          options: [
            { id: "Tidak ada yang berubah", en: "Nothing changes" },
            { id: "Jumlah grup berkurang satu", en: "The number of groups drops by one" },
            { id: "Root menunjuk elemen lain sehingga terbentuk siklus", en: "The root points at another element, which makes a cycle" },
          ],
        },
      ],
      explanation: {
        id: "Union find kuat untuk hubungan yang hanya bertambah dan pertanyaan terhubung atau tidak. Ia tidak menyimpan jalur dan tidak mudah memutus hubungan. Jika root keduanya sama, root itu hanya menunjuk dirinya sendiri lagi.",
        en: "Union find is strong when links are only added and the question is connected or not. It does not store paths and cannot easily remove a link. When both roots are the same, that root just points at itself again.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-union-find-1-can-be-true",
      prompt: {
        id: "Ada n variabel bernomor 0 sampai n - 1. Setiap pasangan di same berarti dua variabel nilainya sama, dan setiap pasangan di different berarti nilainya berbeda. Tulis canBeTrue(n, same, different) yang mengembalikan true jika semua aturan bisa dipenuhi sekaligus, dan false jika tidak. Kedua daftar boleh kosong, dan sebuah pasangan bisa menyebut variabel yang sama dua kali.",
        en: "There are n variables numbered 0 to n - 1. Every pair in same means the two variables have equal values, and every pair in different means their values differ. Write canBeTrue(n, same, different), which returns true when all rules can hold at once, and false otherwise. Both lists may be empty, and a pair can name the same variable twice.",
      },
      starter: `boolean canBeTrue(int n, int[][] same, int[][] different) {
    return true;
}`,
      solution: `boolean canBeTrue(int n, int[][] same, int[][] different) {
    int[] parent = new int[n];
    for (int i = 0; i < n; i++) {
        parent[i] = i;
    }
    for (int[] pair : same) {
        parent[find(parent, pair[0])] = find(parent, pair[1]);
    }
    for (int[] pair : different) {
        if (find(parent, pair[0]) == find(parent, pair[1])) {
            return false;
        }
    }
    return true;
}

int find(int[] parent, int x) {
    while (parent[x] != x) {
        x = parent[x];
    }
    return x;
}`,
      explanation: {
        id: "Gabungkan dulu semua pasangan yang sama, karena kesamaan menular lewat variabel lain. Baru setelah itu periksa pasangan berbeda: kalau root-nya sama, aturannya bertentangan. Memeriksa hanya pasangan langsung di same tidak cukup.",
        en: "First merge all equal pairs, because equality carries over through other variables. Only then check the different pairs: if their roots match, the rules clash. Checking only the direct pairs in same is not enough.",
      },
      task: {
        type: "code",
        tests: [
          { call: "canBeTrue(3, new int[][]{{0,1}, {1,2}}, new int[][]{{0,2}})", expected: "false" },
          { call: "canBeTrue(4, new int[][]{{0,1}, {2,3}}, new int[][]{{1,2}})", expected: "true" },
          { call: "canBeTrue(2, new int[][]{}, new int[][]{})", expected: "true", hidden: true },
          { call: "canBeTrue(2, new int[][]{}, new int[][]{{1,1}})", expected: "false", hidden: true },
          { call: "canBeTrue(4, new int[][]{{0,1}, {2,3}, {1,2}}, new int[][]{{0,3}})", expected: "false", hidden: true },
          { call: "canBeTrue(5, new int[][]{{0,1}, {0,2}, {3,4}}, new int[][]{{2,3}, {1,4}})", expected: "true", hidden: true },
          { call: "canBeTrue(5, new int[][]{{4,3}, {1,0}}, new int[][]{{0,4}, {3,4}})", expected: "false", hidden: true },
          { call: "canBeTrue(3, new int[][]{{2,0}, {2,1}}, new int[][]{{0,1}})", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-union-find-1-fix-size",
      prompt: {
        id: "groupSize(n, links, x) harus mengembalikan banyaknya elemen di grup yang berisi x. Elemen bernomor 0 sampai n - 1 dan x selalu salah satunya. Pasangan di links bisa berulang atau menghubungkan elemen dengan dirinya sendiri. Temukan dan perbaiki bug-nya.",
        en: "groupSize(n, links, x) should return the number of elements in the group that holds x. Elements are numbered 0 to n - 1 and x is always one of them. A pair in links can repeat or link an element to itself. Find and fix the bug.",
      },
      starter: `int groupSize(int n, int[][] links, int x) {
    int[] parent = new int[n];
    int[] size = new int[n];
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int[] link : links) {
        int rootA = find(parent, link[0]);
        int rootB = find(parent, link[1]);
        if (rootA != rootB) {
            parent[rootB] = rootA;
            size[rootA] += size[rootB];
        }
    }
    return size[x];
}

int find(int[] parent, int v) {
    while (parent[v] != v) {
        v = parent[v];
    }
    return v;
}`,
      solution: `int groupSize(int n, int[][] links, int x) {
    int[] parent = new int[n];
    int[] size = new int[n];
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int[] link : links) {
        int rootA = find(parent, link[0]);
        int rootB = find(parent, link[1]);
        if (rootA != rootB) {
            parent[rootB] = rootA;
            size[rootA] += size[rootB];
        }
    }
    return size[find(parent, x)];
}

int find(int[] parent, int v) {
    while (parent[v] != v) {
        v = parent[v];
    }
    return v;
}`,
      explanation: {
        id: "size hanya diperbarui di root. Nilai pada elemen yang sudah digantung adalah angka lama, jadi cari dulu root dari x, lalu baca size di sana.",
        en: "size is only updated at roots. The value at an element that has been hung under another is an old number, so first find the root of x, then read size there.",
      },
      task: {
        type: "code",
        tests: [
          { call: "groupSize(4, new int[][]{{0,1}, {1,2}}, 2)", expected: "3" },
          { call: "groupSize(3, new int[][]{{0,1}}, 0)", expected: "2" },
          { call: "groupSize(1, new int[][]{}, 0)", expected: "1", hidden: true },
          { call: "groupSize(4, new int[][]{{0,1}}, 3)", expected: "1", hidden: true },
          { call: "groupSize(5, new int[][]{{0,1}, {2,3}, {1,3}}, 3)", expected: "4", hidden: true },
          { call: "groupSize(3, new int[][]{{0,1}, {1,0}, {0,0}}, 1)", expected: "2", hidden: true },
        ],
      },
    },
  ],
};

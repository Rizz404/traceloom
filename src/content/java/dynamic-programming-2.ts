import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dynamic-programming-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

const questions: Question[] = [
  {
    ...base,
    id: "java-dynamic-programming-2-grid-rows",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Baris pertama dan kolom pertama berisi 1. Sel lain adalah jumlah sel di atas dan di kiri. Baris keempat memakai hasil baris ketiga, jadi nilainya [1, 4, 10, 20]. `Arrays.toString` mencetak isi satu baris dengan kurung siku dan koma.",
      en: "The first row and first column hold 1. Every other cell is the sum of the cell above and the cell to the left. The fourth row uses the third row, so it is [1, 4, 10, 20]. `Arrays.toString` prints one row with square brackets and commas.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[][] dp = new int[4][4];
    for (int r = 0; r < 4; r++) {
        for (int c = 0; c < 4; c++) {
            if (r == 0 || c == 0) dp[r][c] = 1;
            else dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
        }
        IO.println(Arrays.toString(dp[r]));
    }
}`,
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-cheapest-cell",
    prompt: {
      id: "Kamu berjalan dari kiri atas ke kanan bawah, hanya ke kanan atau ke bawah, dan membayar setiap sel yang dilewati termasuk awal dan akhir. dp[r][c] adalah total termurah untuk sampai ke sel itu.",
      en: "You walk from the top left to the bottom right, moving only right or down, and pay every cell you pass including the start and the end. dp[r][c] is the cheapest total to reach that cell.",
    },
    code: `int[][] grid = {
    {4, 3, 1},
    {1, 8, 2},
    {6, 1, 3},
};

void main() {
}`,
    choices: [
      {
        prompt: { id: "Sel mana yang dibutuhkan dp[1][1]?", en: "Which cells does dp[1][1] need?" },
        options: [
          { id: "dp[2][1] dan dp[1][2]", en: "dp[2][1] and dp[1][2]" },
          { id: "dp[0][0] saja", en: "dp[0][0] only" },
          { id: "dp[0][1] dan dp[1][0]", en: "dp[0][1] and dp[1][0]" },
        ],
      },
      {
        prompt: { id: "Nilai dp[2][2]", en: "Value of dp[2][2]" },
        options: [
          { id: "11", en: "11" },
          { id: "13", en: "13" },
          { id: "14", en: "14" },
        ],
      },
    ],
    explanation: {
      id: "Sel hanya bisa dicapai dari atas atau kiri. Tabelnya 4 7 8, lalu 5 13 10, lalu 11 12 13. Jadi total termurah ke sel terakhir adalah 13.",
      en: "A cell can only be reached from above or from the left. The table is 4 7 8, then 5 13 10, then 11 12 13. So the cheapest total to the last cell is 13.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-walls",
    prompt: {
      id: "grid berisi 0 (kosong) dan 1 (tembok), minimal satu baris dan satu kolom, paling besar 15 x 15, dan semua baris sama panjang. countPaths(grid) harus mengembalikan banyaknya jalur dari kiri atas ke kanan bawah, hanya ke kanan atau ke bawah, tanpa menginjak tembok. Jika awal atau akhir tembok, hasilnya 0. Waktunya harus O(baris x kolom).",
      en: "grid holds 0 (free) and 1 (wall), with at least one row and one column, at most 15 x 15, and all rows have the same length. countPaths(grid) must return the number of paths from the top left to the bottom right, moving only right or down, never stepping on a wall. If the start or the end is a wall, the result is 0. It must run in O(rows x columns).",
    },
    starter: `int countPaths(int[][] grid) {
    return 0;
}`,
    solution: `int countPaths(int[][] grid) {
    int rows = grid.length;
    int cols = grid[0].length;
    int[][] dp = new int[rows][cols];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 1) continue;
            if (r == 0 && c == 0) {
                dp[r][c] = 1;
            } else {
                int up = r > 0 ? dp[r - 1][c] : 0;
                int left = c > 0 ? dp[r][c - 1] : 0;
                dp[r][c] = up + left;
            }
        }
    }
    return dp[rows - 1][cols - 1];
}`,
    explanation: {
      id: "Jalur ke sebuah sel datang dari atas atau kiri, jadi jumlahkan keduanya. Tembok tetap bernilai default 0. Mengisi 1 di seluruh baris pertama salah jika ada tembok di baris itu.",
      en: "Paths into a cell come from above or from the left, so add both. A wall keeps the default 0. Filling the whole first row with 1 is wrong when that row has a wall.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countPaths(new int[][]{{0, 0}, {0, 0}})", expected: "2" },
        { call: "countPaths(new int[][]{{0, 0, 0}, {0, 1, 0}, {0, 0, 0}})", expected: "2" },
        { call: "countPaths(new int[][]{{1}})", expected: "0", hidden: true },
        { call: "countPaths(new int[][]{{0}})", expected: "1", hidden: true },
        { call: "countPaths(new int[][]{{0, 1, 0}})", expected: "0", hidden: true },
        { call: "countPaths(new int[15][15])", expected: "40116600", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-one-row",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write arrays like [1, 2, 3].",
    },
    explanation: {
      id: "Satu array dipakai untuk satu baris tabel. Sebelum ditimpa, `row[c]` masih berisi nilai dari atas, sedangkan `row[c - 1]` sudah nilai baru dari kiri. Yang dipilih adalah yang lebih besar.",
      en: "One array holds one row of the table. Before it is overwritten, `row[c]` still holds the value from above, while `row[c - 1]` is already the new value from the left. The larger one is chosen.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] grid = {{4, 2, 3}, {1, 7, 2}};
    int[] row = new int[3];
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++) {
            if (c == 0) {
                row[c] += grid[r][c];
            } else if (r == 0) {
                row[c] = row[c - 1] + grid[r][c];
            } else {
                row[c] = Math.max(row[c], row[c - 1]) + grid[r][c];
            }
        }
    }
}`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["row"] },
        { line: 11, visit: 1, variables: ["r", "c", "row"] },
        { line: 11, visit: 2, variables: ["row"] },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-triangle",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 10, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 10, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Baris r punya r + 1 sel, sehingga jumlahnya 1 + 2 + ... + n = n(n + 1) / 2. Tabel segitiga hanya sekitar separuh persegi, tetapi pertumbuhannya tetap kuadratik.",
      en: "Row r has r + 1 cells, so the total is 1 + 2 + ... + n = n(n + 1) / 2. A triangular table is only about half a square, but it still grows quadratically.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    int[][] dp = new int[n][];
    for (int r = 0; r < n; r++) {
        dp[r] = new int[r + 1];
        for (int c = 0; c <= r; c++) {
            IO.println(r + " " + c);
            if (c == 0 || c == r) dp[r][c] = 1;
            else dp[r][c] = dp[r - 1][c - 1] + dp[r - 1][c];
        }
    }
}`,
      call: "work(n)",
      n: 10,
      formula: "n(n+1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-square",
    prompt: {
      id: "grid berisi 0 dan 1, semua baris sama panjang, paling besar 100 x 100. maxSquare(grid) harus mengembalikan panjang sisi persegi terbesar yang seluruh selnya 1. Kembalikan 0 jika tidak ada 1 atau grid tidak punya baris.",
      en: "grid holds 0 and 1, all rows have the same length, and it is at most 100 x 100. maxSquare(grid) must return the side length of the largest square whose cells are all 1. Return 0 when there is no 1 or the grid has no rows.",
    },
    starter: `int maxSquare(int[][] grid) {
    return 0;
}`,
    solution: `int maxSquare(int[][] grid) {
    int[][] dp = new int[grid.length][];
    int best = 0;
    for (int r = 0; r < grid.length; r++) {
        dp[r] = new int[grid[r].length];
        for (int c = 0; c < grid[r].length; c++) {
            int side = grid[r][c];
            if (side == 1 && r > 0 && c > 0) {
                side = 1 + Math.min(dp[r - 1][c - 1], Math.min(dp[r - 1][c], dp[r][c - 1]));
            }
            dp[r][c] = side;
            best = Math.max(best, side);
        }
    }
    return best;
}`,
    explanation: {
      id: "`dp[r][c]` adalah sisi persegi terbesar yang pojok kanan bawahnya di sel itu. Persegi hanya bisa membesar jika tetangga atas, kiri, dan diagonal mendukung, jadi ambil minimum ketiganya lalu tambah 1. `Math.min` menerima dua angka, jadi panggil dua kali.",
      en: "`dp[r][c]` is the side of the largest square whose bottom right corner is that cell. A square grows only if the cells above, left and diagonal all support it, so take their minimum and add 1. `Math.min` takes two numbers, so call it twice.",
    },
    task: {
      type: "code",
      tests: [
        { call: "maxSquare(new int[][]{{1, 1}, {1, 1}})", expected: "2" },
        { call: "maxSquare(new int[][]{{1, 0}, {0, 1}})", expected: "1" },
        { call: "maxSquare(new int[][]{})", expected: "0", hidden: true },
        { call: "maxSquare(new int[][]{{0}})", expected: "0", hidden: true },
        { call: "maxSquare(new int[][]{{1, 1, 1}, {1, 1, 1}, {1, 1, 0}})", expected: "2", hidden: true },
        { call: "maxSquare(new int[][]{{1, 1, 1, 1}})", expected: "1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-shared-rows",
    prompt: predict,
    ...varying(
      [5, 8],
      (int) => {
        const a = int(1, 9);
        return [a, a + int(1, 9)];
      },
      ([a, b]) => ({
        explanation: {
          id: `\`shared[1] = shared[0]\` membuat dua baris \`shared\` menunjuk array yang sama, jadi ${a} dan ${b} muncul di baris yang sama. Baris \`own\` terpisah, sehingga ${a} hanya di \`own[0]\` dan ${b} hanya di \`own[1]\`. Tabel DP dengan baris bersama akan rusak.`,
          en: `\`shared[1] = shared[0]\` makes both rows of \`shared\` the same array, so ${a} and ${b} land in one row. The rows of \`own\` are separate, so ${a} is only in \`own[0]\` and ${b} only in \`own[1]\`. A DP table with shared rows gets corrupted.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int[][] shared = new int[2][3];
    shared[1] = shared[0];
    int[][] own = new int[2][3];
    shared[0][1] = ${a};
    shared[1][2] = ${b};
    own[0][1] = ${a};
    own[1][2] = ${b};
    IO.println(Arrays.toString(shared[0]));
    IO.println(Arrays.toString(own[0]));
    IO.println(Arrays.toString(own[1]));
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-dynamic-programming-2-diagonal",
    prompt: predict,
    ...varying(
      [2, 5, 1, 4, 3, 6, 7, 2, 8],
      (int) => {
        const v = Array.from({ length: 9 }, () => int(1, 9));
        v[0] = int(1, 8);
        v[1] = v[0] + int(1, 9 - v[0]);
        v[3] = v[0] + int(1, 9 - v[0]);
        return v;
      },
      (v) => ({
        explanation: {
          id: `Transition ini hanya membaca sel kiri atas, jadi setiap diagonal dijumlahkan sendiri. Tepi menyalin grid. Baris kedua menjadi ${v[3]}, ${v[0] + v[4]}, ${v[1] + v[5]} dan baris ketiga ${v[6]}, ${v[3] + v[7]}, ${v[0] + v[4] + v[8]}. Kesalahan umum adalah memakai sel atas atau kiri.`,
          en: `This transition reads only the upper left cell, so each diagonal is summed on its own. The edges copy the grid. The second row becomes ${v[3]}, ${v[0] + v[4]}, ${v[1] + v[5]} and the third ${v[6]}, ${v[3] + v[7]}, ${v[0] + v[4] + v[8]}. A common mistake is to use the cell above or to the left.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int[][] grid = {{${v[0]}, ${v[1]}, ${v[2]}}, {${v[3]}, ${v[4]}, ${v[5]}}, {${v[6]}, ${v[7]}, ${v[8]}}};
    int[][] dp = new int[3][3];
    for (int r = 0; r < 3; r++) {
        for (int c = 0; c < 3; c++) {
            if (r == 0 || c == 0) dp[r][c] = grid[r][c];
            else dp[r][c] = dp[r - 1][c - 1] + grid[r][c];
        }
        IO.println(Arrays.toString(dp[r]));
    }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-dynamic-programming-2-falling",
    prompt: predict,
    ...varying(
      [5, 2, 8, 4, 9, 6, 3, 7, 1],
      (int) => {
        const low = int(1, 5);
        const top = [low, low + int(1, 4), low + int(1, 4)];
        if (int(0, 1) === 1) top.reverse();
        return [...top, ...Array.from({ length: 6 }, () => int(1, 9))];
      },
      (v) => {
        const second = [0, 1, 2].map((c) => v[3 + c] + Math.min(...v.slice(0, 3).filter((_, k) => Math.abs(k - c) <= 1)));
        const third = [0, 1, 2].map((c) => v[6 + c] + Math.min(...second.filter((_, k) => Math.abs(k - c) <= 1)));
        return {
          explanation: {
            id: `Jalur turun satu baris, lurus atau miring satu kolom. Tiap sel memilih yang termurah dari paling banyak tiga sel di atasnya: baris kedua ${second.join(", ")}, baris ketiga ${third.join(", ")}. Jalur boleh berakhir di kolom mana pun, jadi jawabannya minimum baris terakhir, ${Math.min(...third)}.`,
            en: `A path goes down one row, straight or one column sideways. Each cell picks the cheapest of at most three cells above: the second row is ${second.join(", ")}, the third is ${third.join(", ")}. A path may end in any column, so the answer is the minimum of the last row, ${Math.min(...third)}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[][] grid = {{${v[0]}, ${v[1]}, ${v[2]}}, {${v[3]}, ${v[4]}, ${v[5]}}, {${v[6]}, ${v[7]}, ${v[8]}}};
    int[] prev = grid[0];
    for (int r = 1; r < 3; r++) {
        int[] next = new int[3];
        for (int c = 0; c < 3; c++) {
            int best = prev[c];
            if (c > 0) best = Math.min(best, prev[c - 1]);
            if (c < 2) best = Math.min(best, prev[c + 1]);
            next[c] = best + grid[r][c];
        }
        prev = next;
        IO.println(Arrays.toString(prev));
    }
    IO.println(Math.min(prev[0], Math.min(prev[1], prev[2])));
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-dynamic-programming-2-bottom-up",
    prompt: {
      id: "tri adalah segitiga angka. Dari puncak kamu turun ke baris berikutnya, ke posisi yang sama atau satu di kanannya. best diisi dari baris paling bawah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "tri is a triangle of numbers. From the top you go down to the next row, to the same position or one to the right. best is filled from the bottom row. Fill in the variables right after the given line has run. Write arrays like [1, 2].",
    },
    ...varying(
      [3, 7, 4, 6, 2, 5],
      (int) => {
        const e = int(1, 4);
        const b = int(1, 8);
        const c = b + int(1, 9 - b);
        const [left, right] = int(0, 1) === 1 ? [c, b] : [b, c];
        return [int(1, 9), left, right, e + int(1, 5), e, e + int(1, 5)];
      },
      ([a, b, c, d, e, f]) => {
        const x = b + Math.min(d, e);
        const y = c + Math.min(e, f);
        return {
          explanation: {
            id: `Baris tengah menjadi ${x} dan ${y}: tiap angka ditambah yang lebih kecil dari dua anaknya. Puncak menjadi ${a} + min(${x}, ${y}) = ${a + Math.min(x, y)}. Karena c berjalan naik, \`best[c + 1]\` masih nilai dari baris di bawah saat dibaca.`,
            en: `The middle row becomes ${x} and ${y}: each number plus the smaller of its two children. The top becomes ${a} + min(${x}, ${y}) = ${a + Math.min(x, y)}. Because c goes upward, \`best[c + 1]\` still holds the value of the row below when it is read.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[][] tri = {{${a}}, {${b}, ${c}}, {${d}, ${e}, ${f}}};
    int[] best = {${d}, ${e}, ${f}};
    for (int r = 1; r >= 0; r--) {
        for (int c = 0; c <= r; c++) {
            best[c] = tri[r][c] + Math.min(best[c], best[c + 1]);
        }
    }
}`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["r", "c", "best"] },
              { line: 6, visit: 2, variables: ["r", "c", "best"] },
              { line: 6, visit: 3, variables: ["r", "c", "best"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-dynamic-programming-2-three-moves",
    prompt: {
      id: "Dari kiri atas kamu boleh bergerak ke kanan, ke bawah, atau diagonal ke kanan bawah. dp[r][c] adalah banyaknya jalur ke sel itu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis tabel seperti [[1, 2], [3, 4]].",
      en: "From the top left you may move right, down, or diagonally down right. dp[r][c] is the number of paths to that cell. Fill in the variables right after the given line has run. Write tables like [[1, 2], [3, 4]].",
    },
    explanation: {
      id: "Ada tiga langkah terakhir yang mungkin, jadi tiap sel menjumlahkan atas, kiri, dan diagonal. Baris kedua menjadi 1, 3, 5, 7 dan baris ketiga 1, 5, 13, 25. Kesalahan umum adalah lupa sel diagonal.",
      en: "There are three possible last moves, so each cell adds above, left and diagonal. The second row becomes 1, 3, 5, 7 and the third 1, 5, 13, 25. A common mistake is forgetting the diagonal cell.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] dp = {{1, 1, 1, 1}, {1, 0, 0, 0}, {1, 0, 0, 0}};
    for (int r = 1; r < 3; r++) {
        for (int c = 1; c < 4; c++) {
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1] + dp[r - 1][c - 1];
        }
    }
}`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["r", "c", "dp"] },
        { line: 5, visit: 4, variables: ["r", "c", "dp"] },
        { line: 5, visit: 6, variables: ["dp"] },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-fill-order",
    prompt: {
      id: "Tabel berukuran rows × cols memakai transition dp[r][c] = grid[r][c] + max(dp[r + 1][c], dp[r][c - 1]). Tetangga di luar tabel dianggap 0. Jalur mulai di kiri bawah dan hanya ke atas atau ke kanan.",
      en: "A rows × cols table uses the transition dp[r][c] = grid[r][c] + max(dp[r + 1][c], dp[r][c - 1]). Neighbors outside the table count as 0. A path starts at the bottom left and moves only up or right.",
    },
    choices: [
      {
        prompt: { id: "Urutan loop yang benar", en: "The correct loop order" },
        options: [
          { id: "r dari 0 naik, c dari 0 naik", en: "r from 0 up, c from 0 up" },
          { id: "r dari rows - 1 turun, c dari cols - 1 turun", en: "r from rows - 1 down, c from cols - 1 down" },
          { id: "r dari rows - 1 turun, c dari 0 naik", en: "r from rows - 1 down, c from 0 up" },
        ],
      },
      {
        prompt: { id: "Sel yang berisi total terbaik sampai kanan atas", en: "The cell with the best total up to the top right" },
        options: [
          { id: "dp[0][cols - 1]", en: "dp[0][cols - 1]" },
          { id: "dp[rows - 1][cols - 1]", en: "dp[rows - 1][cols - 1]" },
          { id: "dp[rows - 1][0]", en: "dp[rows - 1][0]" },
        ],
      },
    ],
    explanation: {
      id: "Sel membaca sel di bawahnya dan di kirinya. Jadi baris bawah diisi lebih dulu (r turun), dan di dalam baris dari kiri (c naik). Jalurnya berakhir di kanan atas, yaitu baris 0 kolom cols - 1.",
      en: "A cell reads the cell below and the cell to the left. So lower rows are filled first (r goes down), and inside a row from the left (c goes up). The path ends at the top right, which is row 0, column cols - 1.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-interior-cost",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali, dengan n minimal 1. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once, with n at least 1. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Kedua loop mulai dari 1, jadi baris 0 dan kolom 0 tidak dikunjungi. Sel yang diisi: n - 1 baris dikali 2n - 1 kolom. Totalnya (n - 1)(2n - 1), kuadratik. Kesalahan umum adalah menjawab n × 2n, padahal baris 0 dan kolom 0 tidak dihitung.",
      en: "Both loops start at 1, so row 0 and column 0 are not visited. The cells filled are: n - 1 rows times 2n - 1 columns. The total is (n - 1)(2n - 1), quadratic. A common mistake is answering n × 2n, although row 0 and column 0 are not counted.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    int[][] dp = new int[n][2 * n];
    for (int r = 1; r < n; r++) {
        for (int c = 1; c < 2 * n; c++) {
            IO.println(r + " " + c);
            dp[r][c] = Math.max(dp[r - 1][c], dp[r][c - 1]);
        }
    }
}`,
      call: "work(n)",
      n: 8,
      formula: "(n-1)(2n-1)",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-edit-distance",
    prompt: {
      id: "editDistance(a, b) harus mengembalikan jumlah operasi paling sedikit untuk mengubah teks a menjadi b. Satu operasi adalah menyisipkan, menghapus, atau mengganti satu karakter. Teks boleh kosong, panjangnya paling banyak 30. Waktunya harus O(panjang a × panjang b).",
      en: "editDistance(a, b) must return the smallest number of operations that turn text a into b. One operation inserts, deletes or replaces one character. Texts may be empty and have at most 30 characters. It must run in O(length of a × length of b).",
    },
    starter: `int editDistance(String a, String b) {
    return 0;
}`,
    solution: `int editDistance(String a, String b) {
    int[][] dp = new int[a.length() + 1][b.length() + 1];
    for (int i = 0; i <= a.length(); i++) {
        for (int j = 0; j <= b.length(); j++) {
            if (i == 0 || j == 0) {
                dp[i][j] = i + j;
            } else {
                int change = a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1;
                int side = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1);
                dp[i][j] = Math.min(side, dp[i - 1][j - 1] + change);
            }
        }
    }
    return dp[a.length()][b.length()];
}`,
    explanation: {
      id: "dp[i][j] adalah jawaban untuk i karakter pertama a dan j karakter pertama b. Langkah terakhirnya hapus (atas), sisip (kiri), atau ganti (diagonal, gratis jika karakternya sama). Membandingkan posisi demi posisi salah saat teks hanya bergeser.",
      en: "dp[i][j] answers for the first i characters of a and the first j of b. The last move is a delete (above), an insert (left) or a replace (diagonal, free when the characters match). Comparing position by position is wrong when the text is only shifted.",
    },
    task: {
      type: "code",
      tests: [
        { call: "editDistance(\"cat\", \"cut\")", expected: "1" },
        { call: "editDistance(\"abcdef\", \"bcdefa\")", expected: "2" },
        { call: "editDistance(\"\", \"abc\")", expected: "3", hidden: true },
        { call: "editDistance(\"abc\", \"\")", expected: "3", hidden: true },
        { call: "editDistance(\"same\", \"same\")", expected: "0", hidden: true },
        { call: "editDistance(\"kitten\", \"sitting\")", expected: "3", hidden: true },
        { call: "editDistance(\"a\".repeat(20), \"b\".repeat(20))", expected: "20", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-2-interleave",
    prompt: {
      id: "isMix(a, b, c) harus mengembalikan true jika c bisa disusun dengan menggabungkan huruf a dan b: semua huruf keduanya terpakai tepat sekali, dan urutan huruf di dalam a maupun di dalam b tetap. Panjang a dan b masing-masing 0 sampai 30. Tiga teks kosong hasilnya true. Waktunya harus O(panjang a × panjang b). Kode awal salah untuk sebagian input. Perbaiki.",
      en: "isMix(a, b, c) must return true when c can be built by interleaving the letters of a and b: every letter of both is used exactly once, and the letters of a, and those of b, keep their order. a and b have 0 to 30 letters each. Three empty texts give true. It must run in O(length of a × length of b). The starting code is wrong for some inputs. Fix it.",
    },
    starter: `boolean isMix(String a, String b, String c) {
    if (c.length() != a.length() + b.length()) return false;
    int i = 0;
    int j = 0;
    for (int k = 0; k < c.length(); k++) {
        char letter = c.charAt(k);
        if (i < a.length() && a.charAt(i) == letter) i++;
        else if (j < b.length() && b.charAt(j) == letter) j++;
        else return false;
    }
    return true;
}`,
    solution: `boolean isMix(String a, String b, String c) {
    if (c.length() != a.length() + b.length()) return false;
    boolean[][] can = new boolean[a.length() + 1][b.length() + 1];
    can[0][0] = true;
    for (int i = 0; i <= a.length(); i++) {
        for (int j = 0; j <= b.length(); j++) {
            if (i > 0 && can[i - 1][j] && a.charAt(i - 1) == c.charAt(i + j - 1)) can[i][j] = true;
            if (j > 0 && can[i][j - 1] && b.charAt(j - 1) == c.charAt(i + j - 1)) can[i][j] = true;
        }
    }
    return can[a.length()][b.length()];
}`,
    explanation: {
      id: "Kode awal greedy: kalau huruf a dan huruf b sama-sama cocok, ia selalu memakai a, dan tidak pernah bisa kembali. State `can[i][j]` menjawab apakah i huruf a dan j huruf b bisa menyusun i + j huruf pertama c. Huruf terakhirnya datang dari a (sel di atas) atau dari b (sel di kiri). Mencoba semua cara terlalu lambat.",
      en: "The starting code is greedy: when the next letter of a and of b both match, it always uses a and can never go back. The state `can[i][j]` says whether i letters of a and j letters of b can build the first i + j letters of c. The last letter came from a (the cell above) or from b (the cell to the left). Trying every way is too slow.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isMix(\"ab\", \"cd\", \"acbd\")", expected: "true" },
        { call: "isMix(\"ab\", \"ac\", \"acab\")", expected: "true" },
        { call: "isMix(\"ac\", \"ab\", \"acab\")", expected: "true" },
        { call: "isMix(\"\", \"\", \"\")", expected: "true", hidden: true },
        { call: "isMix(\"\", \"xy\", \"xy\")", expected: "true", hidden: true },
        { call: "isMix(\"ab\", \"cd\", \"acdc\")", expected: "false", hidden: true },
        { call: "isMix(\"a\", \"b\", \"abb\")", expected: "false", hidden: true },
        { call: "isMix(\"a\".repeat(18) + \"xy\", \"a\".repeat(18) + \"yx\", \"a\".repeat(36) + \"xxyy\")", expected: "false", hidden: true },
      ],
    },
  },
];

export const dynamicProgramming2: LevelContent = {
  lesson: {
    level: "dynamic-programming-2",
    sections: [
      {
        title: { id: "Peta jalan berkotak", en: "A city grid" },
        body: {
          id: "Di kota dengan jalan berbentuk kotak, kamu hanya berjalan ke timur atau ke selatan. Banyaknya rute menuju sebuah persimpangan sama dengan rute dari persimpangan di utaranya ditambah rute dari baratnya.\n\nSatu angka tidak cukup untuk menyatakan posisi. Kamu butuh baris dan kolom, jadi tabelnya dua dimensi: `dp[r][c]`.\n\nIde yang sama berlaku setiap kali state ditentukan oleh dua hal, misalnya dua panjang teks, atau jumlah barang dan kapasitas.\n\nBanyaknya sel sama dengan banyaknya baris dikali banyaknya kolom. Itu juga perkiraan pertama untuk waktu dan memori, selama setiap sel hanya butuh pekerjaan tetap. Grid 1000 x 1000 berarti satu juta sel, jadi ukuran input tetap perlu diperhatikan.\n\nSebelum menulis kode, gambar tabel kecil di kertas dan isi beberapa sel dengan tangan.",
          en: "In a city with a grid of streets, you only walk east or south. The number of routes to a junction equals the routes from the junction to its north plus those from its west.\n\nOne number is not enough to describe the position. You need a row and a column, so the table has two dimensions: `dp[r][c]`.\n\nThe same idea applies whenever two things decide the state, such as two text lengths, or a number of items and a capacity.\n\nThe number of cells is the number of rows times the number of columns. That is also the first estimate for time and memory, as long as each cell needs a fixed amount of work. A 1000 x 1000 grid means a million cells, so the input size still matters.\n\nBefore writing code, draw a small table on paper and fill a few cells by hand.",
        },
      },
      {
        title: { id: "Cara mengisinya", en: "How to fill it" },
        body: {
          id: "Pertama, ucapkan arti `dp[r][c]`. Kedua, isi baris pertama dan kolom pertama, karena mereka tidak punya tetangga lengkap. Ketiga, tulis transition. Keempat, pilih urutan agar tetangga yang dibaca sudah terisi.\n\nJika sel membaca atas dan kiri, isi baris demi baris dari kiri ke kanan.\n\n`new int[rows][cols]` membuat tiap baris sebagai array tersendiri, semua berisi 0. Jika kamu menulis `dp[1] = dp[0]`, kedua baris menjadi array yang sama, sehingga mengubah satu mengubah yang lain.",
          en: "First, say what `dp[r][c]` means. Second, fill the first row and first column, because they lack some neighbors. Third, write the transition. Fourth, choose an order so the neighbors you read are already filled.\n\nIf a cell reads above and left, fill row by row from left to right.\n\n`new int[rows][cols]` creates every row as its own array, all holding 0. If you write `dp[1] = dp[0]`, both rows become the same array, so changing one changes the other.",
        },
      },
      {
        title: { id: "Jejak: rute di grid", en: "Trace: routes in a grid" },
        body: {
          id: "Program di bawah menghitung rute pada grid dengan 3 baris dan 4 kolom. Baris 5 memberi 1 untuk tepi, karena hanya ada satu cara lurus ke sana. Baris 6 menjumlahkan atas dan kiri.\n\nBaris tabel menjadi 1 1 1 1, lalu 1 2 3 4, lalu 1 3 6 10. Jawaban ada di pojok kanan bawah, yaitu 10.",
          en: "The program below counts routes on a grid with 3 rows and 4 columns. Line 5 gives 1 to the edges, because there is only one straight way there. Line 6 adds above and left.\n\nThe table rows become 1 1 1 1, then 1 2 3 4, then 1 3 6 10. The answer is in the bottom right corner, 10.",
        },
        code: `void main() {
    int[][] dp = new int[3][4];
    for (int r = 0; r < 3; r++) {
        for (int c = 0; c < 4; c++) {
            if (r == 0 || c == 0) dp[r][c] = 1;
            else dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
        }
    }
    IO.println(Arrays.deepToString(dp));
}`,
      },
      {
        title: { id: "Menghemat memori", en: "Saving memory" },
        body: {
          id: "Jika sebuah baris hanya membaca baris sebelumnya dan dirinya sendiri, satu array sudah cukup. Saat kolom c akan ditimpa, `row[c]` masih nilai dari atas dan `row[c - 1]` sudah nilai dari kiri.\n\nWaktunya tetap O(baris x kolom). Memorinya turun dari O(baris x kolom) menjadi O(kolom). Harganya, kamu tidak lagi punya seluruh tabel untuk menelusuri balik pilihan yang diambil.\n\nSaat menjejaki dengan tangan, gambar tabelnya penuh dulu. Menghemat memori baru dilakukan setelah transition terbukti benar.",
          en: "If a row reads only the previous row and itself, one array is enough. When column c is about to be overwritten, `row[c]` is still the value from above and `row[c - 1]` is already the value from the left.\n\nThe time stays O(rows x columns). The memory drops from O(rows x columns) to O(columns). The price is that you no longer have the whole table to walk back through the choices made.\n\nWhen tracing by hand, draw the full table first. Save memory only after the transition is shown to be right.",
        },
      },
    ],
  },
  questions,
};

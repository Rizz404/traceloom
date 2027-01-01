import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dynamic-programming-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const dynamicProgramming2: Question[] = [
  {
    ...base,
    id: "dynamic-programming-2-grid-rows",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Baris pertama dan kolom pertama berisi 1. Sel lain adalah jumlah sel di atas dan di kiri. Baris ketiga memakai hasil baris kedua, jadi nilainya 1, 3, 6, 10.",
      en: "The first row and first column hold 1. Every other cell is the sum of the cell above and the cell to the left. The third row uses the second row, so it is 1, 3, 6, 10.",
    },
    task: {
      type: "output",
      code: `const dp: number[][] = [];
for (let r = 0; r < 3; r++) {
  dp.push([]);
  for (let c = 0; c < 4; c++) {
    if (r === 0 || c === 0) dp[r].push(1);
    else dp[r].push(dp[r - 1][c] + dp[r][c - 1]);
  }
  console.log(dp[r].join(" "));
}`,
    },
  },
  {
    ...base,
    id: "dynamic-programming-2-cheapest-cell",
    prompt: {
      id: "Kamu berjalan dari kiri atas ke kanan bawah, hanya ke kanan atau ke bawah, dan membayar setiap sel yang dilewati termasuk awal dan akhir. dp[r][c] adalah total termurah untuk sampai ke sel itu.",
      en: "You walk from the top left to the bottom right, moving only right or down, and pay every cell you pass including the start and the end. dp[r][c] is the cheapest total to reach that cell.",
    },
    code: `const grid = [
  [2, 4, 1],
  [1, 7, 3],
  [5, 1, 2],
];`,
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
          { id: "9", en: "9" },
          { id: "11", en: "11" },
          { id: "12", en: "12" },
        ],
      },
    ],
    explanation: {
      id: "Sel hanya bisa dicapai dari atas atau kiri. Tabelnya 2 6 7, lalu 3 10 10, lalu 8 9 11. Jadi total termurah ke sel terakhir adalah 11.",
      en: "A cell can only be reached from above or from the left. The table is 2 6 7, then 3 10 10, then 8 9 11. So the cheapest total to the last cell is 11.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "dynamic-programming-2-walls",
    prompt: {
      id: "grid berisi 0 (kosong) dan 1 (tembok), minimal satu baris dan satu kolom, paling besar 15 × 15. countPaths(grid) harus mengembalikan banyaknya jalur dari kiri atas ke kanan bawah, hanya ke kanan atau ke bawah, tanpa menginjak tembok. Jika awal atau akhir tembok, hasilnya 0. Waktunya harus O(baris × kolom).",
      en: "grid holds 0 (free) and 1 (wall), with at least one row and one column, at most 15 × 15. countPaths(grid) must return the number of paths from the top left to the bottom right, moving only right or down, never stepping on a wall. If the start or the end is a wall, the result is 0. It must run in O(rows × columns).",
    },
    starter: `function countPaths(grid: number[][]): number {
  return 0;
}`,
    solution: `function countPaths(grid: number[][]): number {
  const dp: number[][] = [];
  for (let r = 0; r < grid.length; r++) {
    dp.push([]);
    for (let c = 0; c < grid[0].length; c++) {
      let value = 0;
      if (grid[r][c] === 0) {
        if (r === 0 && c === 0) value = 1;
        else value = (r > 0 ? dp[r - 1][c] : 0) + (c > 0 ? dp[r][c - 1] : 0);
      }
      dp[r].push(value);
    }
  }
  return dp[grid.length - 1][grid[0].length - 1];
}`,
    explanation: {
      id: "Jalur ke sebuah sel datang dari atas atau kiri, jadi jumlahkan keduanya. Tembok bernilai 0. Mengisi 1 di seluruh baris pertama salah jika ada tembok di baris itu.",
      en: "Paths into a cell come from above or from the left, so add both. A wall is 0. Filling the whole first row with 1 is wrong when that row has a wall.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countPaths([[0, 0], [0, 0]])", expected: "2" },
        { call: "countPaths([[0, 0, 0], [0, 1, 0], [0, 0, 0]])", expected: "2" },
        { call: "countPaths([[1]])", expected: "0", hidden: true },
        { call: "countPaths([[0]])", expected: "1", hidden: true },
        { call: "countPaths([[0, 1, 0]])", expected: "0", hidden: true },
        { call: "countPaths(Array.from({ length: 15 }, () => Array(15).fill(0)))", expected: "40116600", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-2-one-row",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write arrays like [1, 2, 3].",
    },
    explanation: {
      id: "Satu array dipakai untuk satu baris tabel. Sebelum ditimpa, row[c] masih berisi nilai dari atas, sedangkan row[c - 1] sudah nilai baru dari kiri. Yang dipilih adalah yang lebih besar.",
      en: "One array holds one row of the table. Before it is overwritten, row[c] still holds the value from above, while row[c - 1] is already the new value from the left. The larger one is chosen.",
    },
    task: {
      type: "trace",
      code: `const grid = [[3, 1, 4], [2, 6, 1]];
const row = [0, 0, 0];
for (let r = 0; r < 2; r++) {
  for (let c = 0; c < 3; c++) {
    if (c === 0) row[c] += grid[r][c];
    else if (r === 0) row[c] = row[c - 1] + grid[r][c];
    else row[c] = Math.max(row[c], row[c - 1]) + grid[r][c];
  }
}`,
      checkpoints: [
        { line: 6, visit: 2, variables: ["row"] },
        { line: 7, visit: 1, variables: ["r", "c", "row"] },
        { line: 7, visit: 2, variables: ["row"] },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-2-triangle",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Baris r punya r + 1 sel, sehingga jumlahnya 1 + 2 + ... + n = n(n + 1) / 2. Tabel segitiga hanya separuh persegi, tetapi pertumbuhannya tetap kuadratik.",
      en: "Row r has r + 1 cells, so the total is 1 + 2 + ... + n = n(n + 1) / 2. A triangular table is only half a square, but it still grows quadratically.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const dp: number[][] = [];
  for (let r = 0; r < n; r++) {
    dp.push([]);
    for (let c = 0; c <= r; c++) {
      console.log(r, c);
      dp[r].push(c === 0 || c === r ? 1 : dp[r - 1][c - 1] + dp[r - 1][c]);
    }
  }
}`,
      call: "work(n)",
      n: 8,
      formula: "n(n+1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "dynamic-programming-2-square",
    prompt: {
      id: "grid berisi 0 dan 1, semua baris sama panjang. maxSquare(grid) harus mengembalikan panjang sisi persegi terbesar yang seluruh selnya 1. Kembalikan 0 jika tidak ada 1 atau grid kosong ([]).",
      en: "grid holds 0 and 1, and all rows have the same length. maxSquare(grid) must return the side length of the largest square whose cells are all 1. Return 0 when there is no 1 or the grid is empty ([]).",
    },
    starter: `function maxSquare(grid: number[][]): number {
  return 0;
}`,
    solution: `function maxSquare(grid: number[][]): number {
  const dp: number[][] = [];
  let best = 0;
  for (let r = 0; r < grid.length; r++) {
    dp.push([]);
    for (let c = 0; c < grid[r].length; c++) {
      let side = grid[r][c];
      if (side === 1 && r > 0 && c > 0) side = 1 + Math.min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1]);
      dp[r].push(side);
      best = Math.max(best, side);
    }
  }
  return best;
}`,
    explanation: {
      id: "dp[r][c] adalah sisi persegi terbesar yang pojok kanan bawahnya di sel itu. Persegi hanya bisa membesar jika tetangga atas, kiri, dan diagonal mendukung, jadi ambil minimum ketiganya lalu tambah 1.",
      en: "dp[r][c] is the side of the largest square whose bottom right corner is that cell. A square grows only if the cells above, left and diagonal all support it, so take their minimum and add 1.",
    },
    task: {
      type: "code",
      tests: [
        { call: "maxSquare([[1, 1], [1, 1]])", expected: "2" },
        { call: "maxSquare([[1, 0], [0, 1]])", expected: "1" },
        { call: "maxSquare([])", expected: "0", hidden: true },
        { call: "maxSquare([[0]])", expected: "0", hidden: true },
        { call: "maxSquare([[1, 1, 1], [1, 1, 1], [1, 1, 0]])", expected: "2", hidden: true },
        { call: "maxSquare([[1, 1, 1, 1]])", expected: "1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-2-shared-rows",
    prompt: predict,
    ...varying(
      [5, 8],
      (int) => {
        const a = int(1, 9);
        return [a, a + int(1, 9)];
      },
      ([a, b]) => ({
        explanation: {
          id: `Array(2).fill([0, 0, 0]) membuat dua baris shared menunjuk array yang sama, jadi ${a} dan ${b} muncul di baris yang sama. Baris own terpisah, sehingga ${a} hanya di own[0] dan ${b} hanya di own[1]. Tabel DP dengan baris bersama akan rusak.`,
          en: `Array(2).fill([0, 0, 0]) makes both rows of shared the same array, so ${a} and ${b} land in one row. The rows of own are separate, so ${a} is only in own[0] and ${b} only in own[1]. A DP table with shared rows gets corrupted.`,
        },
        task: {
          type: "output",
          code: `const shared = Array(2).fill([0, 0, 0]);
const own: number[][] = [];
for (let r = 0; r < 2; r++) own.push([0, 0, 0]);
shared[0][1] = ${a};
shared[1][2] = ${b};
own[0][1] = ${a};
own[1][2] = ${b};
console.log(shared[0].join(" "));
console.log(own[0].join(" "));
console.log(own[1].join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "dynamic-programming-2-diagonal",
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
          code: `const grid = [[${v[0]}, ${v[1]}, ${v[2]}], [${v[3]}, ${v[4]}, ${v[5]}], [${v[6]}, ${v[7]}, ${v[8]}]];
const dp: number[][] = [];
for (let r = 0; r < 3; r++) {
  dp.push([]);
  for (let c = 0; c < 3; c++) {
    if (r === 0 || c === 0) dp[r].push(grid[r][c]);
    else dp[r].push(dp[r - 1][c - 1] + grid[r][c]);
  }
  console.log(dp[r].join(" "));
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "dynamic-programming-2-falling",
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
            code: `const grid = [[${v[0]}, ${v[1]}, ${v[2]}], [${v[3]}, ${v[4]}, ${v[5]}], [${v[6]}, ${v[7]}, ${v[8]}]];
let prev = grid[0];
for (let r = 1; r < 3; r++) {
  const next: number[] = [];
  for (let c = 0; c < 3; c++) {
    let best = prev[c];
    if (c > 0) best = Math.min(best, prev[c - 1]);
    if (c < 2) best = Math.min(best, prev[c + 1]);
    next.push(best + grid[r][c]);
  }
  prev = next;
  console.log(prev.join(" "));
}
console.log(Math.min(...prev));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "dynamic-programming-2-bottom-up",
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
            id: `Baris tengah menjadi ${x} dan ${y}: tiap angka ditambah yang lebih kecil dari dua anaknya. Puncak menjadi ${a} + min(${x}, ${y}) = ${a + Math.min(x, y)}. Karena c berjalan naik, best[c + 1] masih nilai dari baris di bawah saat dibaca.`,
            en: `The middle row becomes ${x} and ${y}: each number plus the smaller of its two children. The top becomes ${a} + min(${x}, ${y}) = ${a + Math.min(x, y)}. Because c goes upward, best[c + 1] still holds the value of the row below when it is read.`,
          },
          task: {
            type: "trace",
            code: `const tri = [[${a}], [${b}, ${c}], [${d}, ${e}, ${f}]];
const best = [${d}, ${e}, ${f}];
for (let r = 1; r >= 0; r--) {
  for (let c = 0; c <= r; c++) {
    best[c] = tri[r][c] + Math.min(best[c], best[c + 1]);
  }
}`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["r", "c", "best"] },
              { line: 5, visit: 2, variables: ["r", "c", "best"] },
              { line: 5, visit: 3, variables: ["r", "c", "best"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "dynamic-programming-2-three-moves",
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
      code: `const dp = [[1, 1, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0]];
for (let r = 1; r < 3; r++) {
  for (let c = 1; c < 4; c++) {
    dp[r][c] = dp[r - 1][c] + dp[r][c - 1] + dp[r - 1][c - 1];
  }
}`,
      checkpoints: [
        { line: 4, visit: 2, variables: ["r", "c", "dp"] },
        { line: 4, visit: 4, variables: ["r", "c", "dp"] },
        { line: 4, visit: 6, variables: ["dp"] },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-2-fill-order",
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
    id: "dynamic-programming-2-interior-cost",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali, dengan n minimal 1. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once, with n at least 1. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Kedua loop mulai dari 1, jadi baris 0 dan kolom 0 tidak dikunjungi. Sel yang diisi: n - 1 baris dikali 2n - 1 kolom. Totalnya (n - 1)(2n - 1), kuadratik. Kesalahan umum adalah menjawab n × 2n, padahal baris 0 dan kolom 0 tidak dihitung.",
      en: "Both loops start at 1, so row 0 and column 0 are not visited. The cells filled are: n - 1 rows times 2n - 1 columns. The total is (n - 1)(2n - 1), quadratic. A common mistake is answering n × 2n, although row 0 and column 0 are not counted.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const dp: number[][] = [];
  for (let r = 0; r < n; r++) dp.push(Array(2 * n).fill(1));
  for (let r = 1; r < n; r++) {
    for (let c = 1; c < 2 * n; c++) {
      console.log(r, c);
      dp[r][c] = Math.max(dp[r - 1][c], dp[r][c - 1]);
    }
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "(n-1)(2n-1)",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "dynamic-programming-2-edit-distance",
    prompt: {
      id: "editDistance(a, b) harus mengembalikan jumlah operasi paling sedikit untuk mengubah teks a menjadi b. Satu operasi adalah menyisipkan, menghapus, atau mengganti satu karakter. Teks boleh kosong, panjangnya paling banyak 30. Waktunya harus O(panjang a × panjang b).",
      en: "editDistance(a, b) must return the smallest number of operations that turn text a into b. One operation inserts, deletes or replaces one character. Texts may be empty and have at most 30 characters. It must run in O(length of a × length of b).",
    },
    starter: `function editDistance(a: string, b: string): number {
  return 0;
}`,
    solution: `function editDistance(a: string, b: string): number {
  const dp: number[][] = [];
  for (let i = 0; i <= a.length; i++) {
    dp.push([]);
    for (let j = 0; j <= b.length; j++) {
      if (i === 0 || j === 0) dp[i].push(i + j);
      else {
        const change = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i].push(Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + change));
      }
    }
  }
  return dp[a.length][b.length];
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
    id: "dynamic-programming-2-interleave",
    prompt: {
      id: "isMix(a, b, c) harus mengembalikan true jika c bisa disusun dengan menggabungkan huruf a dan b: semua huruf keduanya terpakai tepat sekali, dan urutan huruf di dalam a maupun di dalam b tetap. Panjang a dan b masing-masing 0 sampai 30. Tiga teks kosong hasilnya true. Waktunya harus O(panjang a × panjang b). Kode awal salah untuk sebagian input. Perbaiki.",
      en: "isMix(a, b, c) must return true when c can be built by interleaving the letters of a and b: every letter of both is used exactly once, and the letters of a, and those of b, keep their order. a and b have 0 to 30 letters each. Three empty texts give true. It must run in O(length of a × length of b). The starting code is wrong for some inputs. Fix it.",
    },
    starter: `function isMix(a: string, b: string, c: string): boolean {
  if (c.length !== a.length + b.length) return false;
  let i = 0;
  let j = 0;
  for (const letter of c) {
    if (i < a.length && a[i] === letter) i++;
    else if (j < b.length && b[j] === letter) j++;
    else return false;
  }
  return true;
}`,
    solution: `function isMix(a: string, b: string, c: string): boolean {
  if (c.length !== a.length + b.length) return false;
  const can: boolean[][] = [];
  for (let i = 0; i <= a.length; i++) {
    can.push([]);
    for (let j = 0; j <= b.length; j++) {
      const fromA = i > 0 && can[i - 1][j] && a[i - 1] === c[i + j - 1];
      const fromB = j > 0 && can[i][j - 1] && b[j - 1] === c[i + j - 1];
      can[i].push((i === 0 && j === 0) || fromA || fromB);
    }
  }
  return can[a.length][b.length];
}`,
    explanation: {
      id: "Kode awal greedy: kalau huruf a dan huruf b sama-sama cocok, ia selalu memakai a, dan tidak pernah bisa kembali. State can[i][j] menjawab apakah i huruf a dan j huruf b bisa menyusun i + j huruf pertama c. Huruf terakhirnya datang dari a (sel di atas) atau dari b (sel di kiri). Mencoba semua cara terlalu lambat.",
      en: "The starting code is greedy: when the next letter of a and of b both match, it always uses a and can never go back. The state can[i][j] says whether i letters of a and j letters of b can build the first i + j letters of c. The last letter came from a (the cell above) or from b (the cell to the left). Trying every way is too slow.",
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

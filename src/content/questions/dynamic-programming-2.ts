import type { Question } from "../types";

const base = { version: 1, level: "dynamic-programming-2" };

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
];

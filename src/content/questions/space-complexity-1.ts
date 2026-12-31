import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "space-complexity-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const slots = {
  id: "Setiap console.log() menandai satu angka yang ditambahkan ke list dan tetap disimpan. Hitung pemanggilan console.log() saat work(n) dipanggil sekali.",
  en: "Every console.log() marks one number that is added to a list and kept. Count the console.log() calls when work(n) is called once.",
};
const extra = {
  id: "Memori tambahan adalah memori yang dibuat function selain input. Output yang dibuat function ikut dihitung.",
  en: "Extra memory is the memory the function creates besides its input. Output that the function creates counts too.",
};
const growth = [
  { id: "Konstan", en: "Constant" },
  { id: "Linear (sebanding dengan n)", en: "Linear (in proportion to n)" },
  { id: "Kuadratik (sebanding dengan n²)", en: "Quadratic (in proportion to n²)" },
];

export const spaceComplexity1: Question[] = [
  {
    ...base,
    id: "space-complexity-1-total",
    prompt: {
      id: `n adalah panjang xs. ${extra.id}`,
      en: `n is the length of xs. ${extra.en}`,
    },
    code: `function total(xs: number[]): number {
  let sum = 0;
  for (const x of xs) {
    sum += x;
  }
  return sum;
}`,
    choices: [
      {
        prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" },
        options: growth,
      },
    ],
    explanation: {
      id: "Function ini hanya membuat sum dan x, berapa pun panjang xs. Jadi memori tambahannya konstan. Waktunya linear, tetapi waktu dan memori adalah dua hal yang berbeda.",
      en: "The function only creates sum and x, however long xs is. So its extra memory is constant. Its time is linear, but time and memory are two different things.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "space-complexity-1-evens",
    prompt: {
      id: "push menambahkan satu nilai di akhir list. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "push adds one value to the end of a list. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    explanation: {
      id: "Setiap angka genap menambah satu slot ke evens, sedangkan i tetap satu variabel yang nilainya diganti. Semakin besar n, semakin panjang list-nya.",
      en: "Every even number adds one slot to evens, while i stays a single variable whose value is replaced. The bigger n is, the longer the list gets.",
    },
    task: {
      type: "trace",
      code: `const n = 6;
const evens: number[] = [];
for (let i = 1; i <= n; i++) {
  if (i % 2 === 0) {
    evens.push(i);
  }
}
console.log(evens.length);`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["i", "evens"] },
        { line: 5, visit: 2, variables: ["i", "evens"] },
        { line: 5, visit: 3, variables: ["i", "evens"] },
      ],
    },
  },
  {
    ...base,
    id: "space-complexity-1-doubled",
    prompt: {
      id: `n adalah panjang xs. ${extra.id}`,
      en: `n is the length of xs. ${extra.en}`,
    },
    code: `function doubled(xs: number[]): number[] {
  const result: number[] = [];
  for (const x of xs) {
    result.push(x * 2);
  }
  return result;
}`,
    choices: [
      {
        prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" },
        options: [growth[2], growth[0], growth[1]],
      },
    ],
    explanation: {
      id: "result mendapat satu slot untuk setiap elemen xs, jadi memorinya linear. Satu nama variabel tidak berarti memorinya konstan. Yang dihitung adalah isi list-nya.",
      en: "result gets one slot for every element of xs, so the memory is linear. One variable name does not mean constant memory. What counts is what the list holds.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "space-complexity-1-peak",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log(). pop menghapus nilai terakhir dari list.",
      en: "Write everything the program prints, one line per console.log(). pop removes the last value of a list.",
    },
    explanation: {
      id: "List terisi sampai 3 nilai, lalu dua nilai dihapus, lalu satu nilai ditambahkan. Panjang akhirnya 2, tetapi puncaknya 3. Total 4 push bukan memori puncak, karena slot yang sudah dihapus tidak dipakai bersamaan.",
      en: "The list fills up to 3 values, then two values are removed, then one is added. The final length is 2, but the peak is 3. The 4 pushes in total are not the peak memory, because removed slots are not in use at the same time.",
    },
    task: {
      type: "output",
      code: `const box: number[] = [];
let peak = 0;
function add(x: number): void {
  box.push(x);
  if (box.length > peak) peak = box.length;
}
add(1);
add(2);
add(3);
box.pop();
box.pop();
add(4);
console.log(box.length);
console.log(peak);`,
    },
  },
  {
    ...base,
    id: "space-complexity-1-grid",
    prompt: {
      id: `n adalah angka input. ${extra.id}`,
      en: `n is the input number. ${extra.en}`,
    },
    code: `function grid(n: number): number[][] {
  const rows: number[][] = [];
  for (let r = 0; r < n; r++) {
    const row: number[] = [];
    for (let c = 0; c < n; c++) {
      row.push(0);
    }
    rows.push(row);
  }
  return rows;
}`,
    choices: [
      {
        prompt: { id: "Jumlah angka 0 yang tersimpan saat n = 5", en: "Number of zeros stored when n = 5" },
        options: [
          { id: "25", en: "25" },
          { id: "5", en: "5" },
          { id: "10", en: "10" },
        ],
      },
      {
        prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" },
        options: growth,
      },
    ],
    explanation: {
      id: "Ada n baris dan setiap baris punya n slot, jadi n × n = 25 angka saat n = 5. Semua baris tetap tersimpan di rows. Karena itu memorinya kuadratik.",
      en: "There are n rows and every row has n slots, so n × n = 25 numbers when n = 5. All rows stay stored in rows. That is why the memory is quadratic.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "space-complexity-1-peak-size",
    prompt: {
      id: "changes berisi perubahan banyaknya kotak di gudang: angka positif berarti kotak masuk, negatif berarti keluar. Gudang mulai kosong. Tulis peakSize(changes) yang mengembalikan jumlah kotak terbanyak yang pernah ada bersamaan. Jika changes kosong, kembalikan 0. Jumlah kotak tidak pernah negatif. Gunakan beberapa variabel saja, tanpa list baru.",
      en: "changes holds the changes in the number of boxes in a warehouse: a positive number means boxes come in, a negative one means boxes leave. The warehouse starts empty. Write peakSize(changes), which returns the largest number of boxes present at the same time. If changes is empty, return 0. The number of boxes never goes below zero. Use only a few variables, without a new list.",
    },
    starter: `function peakSize(changes: number[]): number {

}`,
    solution: `function peakSize(changes: number[]): number {
  let size = 0;
  let peak = 0;
  for (const change of changes) {
    size += change;
    if (size > peak) peak = size;
  }
  return peak;
}`,
    explanation: {
      id: "Simpan jumlah saat ini dan puncaknya, lalu perbarui puncak setelah setiap perubahan. Menjumlahkan semua angka positif memberi total yang pernah masuk, bukan puncaknya. Dua variabel cukup, jadi memori tambahannya konstan.",
      en: "Keep the current size and the peak, and update the peak after every change. Adding all positive numbers gives the total that ever came in, not the peak. Two variables are enough, so the extra memory is constant.",
    },
    task: {
      type: "code",
      tests: [
        { call: "peakSize([3, 2, -4, 1])", expected: "5" },
        { call: "peakSize([2, -2, 3])", expected: "3" },
        { call: "peakSize([])", expected: "0", hidden: true },
        { call: "peakSize([4, -4, 4, -4])", expected: "4", hidden: true },
        { call: "peakSize([1, 1, 1])", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "space-complexity-1-stairs",
    prompt: {
      id: `${slots.id} Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana memorinya tumbuh?`,
      en: `${slots.en} How many are there for n = 6, what is the formula, and how does the memory grow?`,
    },
    explanation: {
      id: "Baris ke-r menyimpan r angka, jadi totalnya 1 + 2 + ... + n = n(n+1)/2, yaitu 21 untuk n = 6. Semua baris disimpan di rows. Memorinya kuadratik walaupun bentuknya segitiga, bukan persegi.",
      en: "Row r stores r numbers, so the total is 1 + 2 + ... + n = n(n+1)/2, which is 21 for n = 6. All rows are kept in rows. The memory is quadratic even though the shape is a triangle, not a square.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const rows: number[][] = [];
  for (let r = 1; r <= n; r++) {
    const row: number[] = [];
    for (let c = 0; c < r; c++) {
      row.push(c);
      console.log("slot");
    }
    rows.push(row);
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "n(n+1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "space-complexity-1-narrow",
    prompt: {
      id: `${slots.id} Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana memorinya tumbuh?`,
      en: `${slots.en} How many are there for n = 7, what is the formula, and how does the memory grow?`,
    },
    ...varying(
      [3, 2],
      (int) => [int(2, 6), int(1, 5)],
      ([width, extraSlots]) => ({
        explanation: {
          id: `Setiap baris hanya menyimpan ${width} angka, berapa pun n, jadi ${width}n. List header selalu berisi ${extraSlots}. Totalnya ${width * 7 + extraSlots} untuk n = 7. List di dalam list tidak otomatis kuadratik.`,
          en: `Every row stores only ${width} numbers, whatever n is, so ${width}n. The header list always holds ${extraSlots}. The total is ${width * 7 + extraSlots} for n = 7. A list inside a list is not automatically quadratic.`,
        },
        task: {
          type: "complexity",
          code: `function work(n: number): void {
  const header: number[] = [];
  for (let h = 0; h < ${extraSlots}; h++) {
    header.push(h);
    console.log("slot");
  }
  const rows: number[][] = [];
  for (let r = 0; r < n; r++) {
    const row: number[] = [];
    for (let c = 0; c < ${width}; c++) {
      row.push(c);
      console.log("slot");
    }
    rows.push(row);
  }
}`,
          call: "work(n)",
          n: 7,
          formula: `${width}n+${extraSlots}`,
          growth: "linear",
        },
      }),
    ),
  },
  {
    ...base,
    id: "space-complexity-1-temporary",
    prompt: predict,
    ...varying(
      [6, 4],
      (int) => [int(5, 12), int(3, 7)],
      ([turns, size]) => ({
        explanation: {
          id: `Setiap putaran membuat temp baru berisi ${size} angka, lalu temp itu tidak disimpan lagi. Total yang dibuat ${turns} x ${size} = ${turns * size}, tetapi yang hidup bersamaan hanya ${size}. Memori puncak tidak bertambah saat putarannya makin banyak.`,
          en: `Every turn makes a new temp with ${size} numbers, and that temp is not kept afterwards. ${turns} x ${size} = ${turns * size} are created in total, but only ${size} are alive at the same time. The peak memory does not grow with more turns.`,
        },
        task: {
          type: "output",
          code: `let created = 0;
let peak = 0;
for (let t = 0; t < ${turns}; t++) {
  const temp: number[] = [];
  for (let i = 0; i < ${size}; i++) {
    temp.push(i);
    created++;
  }
  if (temp.length > peak) peak = temp.length;
}
console.log(created);
console.log(peak);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "space-complexity-1-recent",
    prompt: {
      id: "shift menghapus nilai pertama dari list. Tulis semua output program, satu baris per console.log().",
      en: "shift removes the first value of a list. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [7, 2],
      (int) => [int(5, 12), int(2, 6)],
      ([n, m]) => ({
        explanation: {
          id: `Setiap kali panjangnya menjadi 4, nilai terlama dibuang. Di akhir tersisa tiga nilai terbaru: ${(n - 2) * m}, ${(n - 1) * m}, ${n * m}. Berapa pun n, list tidak pernah lebih dari 4, jadi memorinya konstan.`,
          en: `Every time the length becomes 4, the oldest value is dropped. At the end the three newest values are left: ${(n - 2) * m}, ${(n - 1) * m}, ${n * m}. Whatever n is, the list never holds more than 4, so the memory is constant.`,
        },
        task: {
          type: "output",
          code: `const recent: number[] = [];
for (let i = 1; i <= ${n}; i++) {
  recent.push(i * ${m});
  if (recent.length > 3) {
    recent.shift();
  }
}
console.log(recent.length);
console.log(recent[0], recent[2]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "space-complexity-1-two-per-turn",
    prompt: {
      id: "push menambahkan satu nilai di akhir list. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "push adds one value to the end of a list. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    ...varying(
      [2, 5],
      (int) => [int(1, 9), int(2, 6)],
      ([a, m]) => ({
        explanation: {
          id: `Setiap putaran menambah dua slot: ${a} lalu ${a * m} di putaran pertama. Setelah 3 putaran ada 6 slot. Secara umum 2n slot, tetap linear walaupun ada dua push.`,
          en: `Every turn adds two slots: ${a} and then ${a * m} in the first turn. After 3 turns there are 6 slots. In general that is 2n slots, still linear although there are two pushes.`,
        },
        task: {
          type: "trace",
          code: `const data: number[] = [];
for (let i = ${a}; i < ${a + 3}; i++) {
  data.push(i);
  data.push(i * ${m});
}
console.log(data.length);`,
          checkpoints: [
            { line: 4, visit: 1, variables: ["data"] },
            { line: 4, visit: 2, variables: ["data"] },
            { line: 4, visit: 3, variables: ["data"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "space-complexity-1-last-row",
    prompt: { id: `n adalah angka input. ${extra.id}`, en: `n is the input number. ${extra.en}` },
    code: `function lastRow(n: number): number[] {
  let row: number[] = [];
  for (let r = 0; r < n; r++) {
    row = [];
    for (let c = 0; c < n; c++) {
      row.push(r + c);
    }
  }
  return row;
}`,
    choices: [
      {
        prompt: { id: "Banyaknya angka yang dibuat seluruhnya saat n = 6", en: "Numbers created in total when n = 6" },
        options: [
          { id: "6", en: "6" },
          { id: "36", en: "36" },
          { id: "12", en: "12" },
        ],
      },
      { prompt: { id: "Pertumbuhan memori puncak", en: "Growth of the peak memory" }, options: [growth[1], growth[0], growth[2]] },
    ],
    explanation: {
      id: "Ada 6 baris dengan 6 angka, jadi 36 angka dibuat. Tetapi row = [] melepas baris lama, sehingga yang disimpan hanya satu baris sepanjang n. Memori puncaknya linear, sementara waktunya kuadratik.",
      en: "There are 6 rows of 6 numbers, so 36 numbers are created. But row = [] lets the old row go, so only one row of length n is kept. The peak memory is linear, while the time is quadratic.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "space-complexity-1-copy-or-loop",
    prompt: {
      id: `n adalah panjang xs. xs.slice() membuat salinan list. ${extra.id}`,
      en: `n is the length of xs. xs.slice() makes a copy of a list. ${extra.en}`,
    },
    code: `function first(xs: number[]): number {
  const copy = xs.slice();
  copy.push(0);
  return copy[0];
}

function pairs(xs: number[]): number {
  let count = 0;
  for (let i = 0; i < xs.length; i++) {
    for (let j = 0; j < xs.length; j++) {
      count++;
    }
  }
  return count;
}`,
    choices: [
      { prompt: { id: "Memori tambahan first(xs)", en: "Extra memory of first(xs)" }, options: growth },
      { prompt: { id: "Memori tambahan pairs(xs)", en: "Extra memory of pairs(xs)" }, options: growth },
    ],
    explanation: {
      id: "first tidak punya loop, tetapi slice() menyalin n elemen, jadi memorinya linear. pairs berputar n² kali, tetapi hanya menyimpan count, i, dan j, jadi memorinya konstan. Banyaknya loop tidak menentukan memori.",
      en: "first has no loop, but slice() copies n elements, so its memory is linear. pairs takes n² turns but only keeps count, i and j, so its memory is constant. The number of loops does not decide the memory.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "space-complexity-1-row-totals",
    prompt: {
      id: "Sebuah grid punya rows baris dan cols kolom. Nilai sel di baris r kolom c (mulai dari 0) adalah r + c. Tulis rowTotals(rows, cols) yang mengembalikan list berisi jumlah setiap baris. Jangan simpan grid-nya. Jika rows 0, kembalikan list kosong. Jika cols 0, setiap jumlah adalah 0.",
      en: "A grid has rows rows and cols columns. The value of the cell in row r, column c (starting at 0) is r + c. Write rowTotals(rows, cols), which returns a list with the total of every row. Do not store the grid. If rows is 0, return an empty list. If cols is 0, every total is 0.",
    },
    starter: `function rowTotals(rows: number, cols: number): number[] {

}`,
    solution: `function rowTotals(rows: number, cols: number): number[] {
  const totals: number[] = [];
  for (let r = 0; r < rows; r++) {
    let sum = 0;
    for (let c = 0; c < cols; c++) {
      sum += r + c;
    }
    totals.push(sum);
  }
  return totals;
}`,
    explanation: {
      id: "Setiap baris cukup dijumlahkan di satu variabel, lalu hanya jumlahnya yang disimpan. Memorinya sebanding dengan rows, bukan rows x cols.",
      en: "Each row only needs one variable to add it up, and then only its total is kept. The memory is in proportion to rows, not rows x cols.",
    },
    task: {
      type: "code",
      tests: [
        { call: "rowTotals(2, 3)", expected: "[3, 6]" },
        { call: "rowTotals(3, 1)", expected: "[0, 1, 2]" },
        { call: "rowTotals(0, 4)", expected: "[]", hidden: true },
        { call: "rowTotals(3, 0)", expected: "[0, 0, 0]", hidden: true },
        { call: "rowTotals(1, 5)", expected: "[10]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "space-complexity-1-fix-grid",
    prompt: {
      id: "makeGrid(rows, cols) harus mengembalikan rows baris, dan setiap baris adalah list baru berisi 0 sampai cols - 1. Jika rows 0, hasilnya list kosong. Jika cols 0, setiap baris kosong. Kode ini salah. Perbaiki.",
      en: "makeGrid(rows, cols) must return rows rows, and every row is a new list holding 0 up to cols - 1. If rows is 0, the result is an empty list. If cols is 0, every row is empty. This code is wrong. Fix it.",
    },
    starter: `function makeGrid(rows: number, cols: number): number[][] {
  const grid: number[][] = [];
  const row: number[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      row.push(c);
    }
    grid.push(row);
  }
  return grid;
}`,
    solution: `function makeGrid(rows: number, cols: number): number[][] {
  const grid: number[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: number[] = [];
    for (let c = 0; c < cols; c++) {
      row.push(c);
    }
    grid.push(row);
  }
  return grid;
}`,
    explanation: {
      id: "Hanya ada satu list row, dan grid menyimpan list yang sama berulang kali, yang terus bertambah panjang. row harus dibuat di dalam loop luar. Grid yang benar memakai rows x cols slot.",
      en: "There is only one row list, and grid stores that same list again and again while it keeps growing. row must be created inside the outer loop. A correct grid uses rows x cols slots.",
    },
    task: {
      type: "code",
      tests: [
        { call: "makeGrid(2, 3)", expected: "[[0, 1, 2], [0, 1, 2]]" },
        { call: "makeGrid(3, 1)", expected: "[[0], [0], [0]]" },
        { call: "makeGrid(0, 3)", expected: "[]", hidden: true },
        { call: "makeGrid(3, 0)", expected: "[[], [], []]", hidden: true },
        { call: "makeGrid(1, 2)", expected: "[[0, 1]]", hidden: true },
      ],
    },
  },
];

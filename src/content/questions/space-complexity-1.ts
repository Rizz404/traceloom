import type { Question } from "../types";

const base = { version: 1, level: "space-complexity-1" };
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
];

import type { Question } from "../types";

const base = { version: 1, level: "union-find-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const unionFind1: Question[] = [
  {
    ...base,
    id: "union-find-1-roots",
    prompt: predict,
    explanation: {
      id: "union menghubungkan root, bukan elemen yang disebut. Pada union(0, 3), root dari 0 adalah 1, jadi parent[1] menjadi 3 dan parent[0] tetap 1. Setelah itu 0, 1, 2, 3 punya root 3, sedangkan 4 sendirian.",
      en: "union links roots, not the elements you name. In union(0, 3), the root of 0 is 1, so parent[1] becomes 3 and parent[0] stays 1. After that 0, 1, 2 and 3 have root 3, while 4 is alone.",
    },
    task: {
      type: "output",
      code: `const parent = [0, 1, 2, 3, 4];
function find(x: number): number {
  while (parent[x] !== x) x = parent[x];
  return x;
}
function union(a: number, b: number) {
  parent[find(a)] = find(b);
}
union(0, 1);
union(2, 3);
union(0, 3);
console.log(parent.join(","));
console.log(find(0) === find(2));
console.log(find(4) === find(0));`,
    },
  },
  {
    ...base,
    id: "union-find-1-read-parent",
    prompt: {
      id: "Sebuah union find menyimpan parent = [0, 0, 1, 2, 4, 4]. Elemen i adalah root jika parent[i] === i. Jawab dua pertanyaan ini.",
      en: "A union find stores parent = [0, 0, 1, 2, 4, 4]. Element i is a root if parent[i] === i. Answer these two questions.",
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
        prompt: { id: "Apa root dari elemen 3?", en: "What is the root of element 3?" },
        options: [
          { id: "2", en: "2" },
          { id: "1", en: "1" },
          { id: "0", en: "0" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "Hanya 0 dan 4 yang menunjuk dirinya sendiri, jadi ada 2 grup. Dari 3 jalurnya 3, 2, 1, 0. Kesalahan umum adalah berhenti di parent langsung, yaitu 2.",
      en: "Only 0 and 4 point to themselves, so there are 2 groups. From 3 the path is 3, 2, 1, 0. The common mistake is to stop at the direct parent, 2.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "union-find-1-compression",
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
      code: `const parent = [0, 0, 1, 2, 3];
let root = 4;
while (parent[root] !== root) root = parent[root];
let x = 4;
while (x !== root) {
  const next = parent[x];
  parent[x] = root;
  x = next;
}
console.log(parent.join(","));`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["x", "parent"] },
        { line: 8, visit: 2, variables: ["x", "parent"] },
        { line: 10, visit: 1, variables: ["root", "parent"] },
      ],
    },
  },
  {
    ...base,
    id: "union-find-1-merge-count",
    prompt: predict,
    explanation: {
      id: "union mengembalikan false jika kedua elemen sudah satu grup, misalnya pasangan (1, 0). Hanya union yang benar-benar menggabungkan yang mengurangi groups. Jadi tiga gabungan dari 5 grup menyisakan 2.",
      en: "union returns false when both elements are already in one group, as for the pair (1, 0). Only a union that really merges lowers groups. So three merges starting from 5 groups leave 2.",
    },
    task: {
      type: "output",
      code: `const parent = [0, 1, 2, 3, 4];
let groups = 5;
function find(x: number): number {
  while (parent[x] !== x) x = parent[x];
  return x;
}
function union(a: number, b: number): boolean {
  const ra = find(a);
  const rb = find(b);
  if (ra === rb) return false;
  parent[rb] = ra;
  groups--;
  return true;
}
console.log(union(0, 1));
console.log(union(2, 3));
console.log(union(1, 0));
console.log(union(3, 1));
console.log(groups, find(3));`,
    },
  },
  {
    ...base,
    id: "union-find-1-chain-cost",
    prompt: {
      id: "work(n) membuat rantai: parent[i] = i - 1, lalu mencari root setiap elemen tanpa path compression. Hitung hanya pemanggilan console.log(), yaitu satu per langkah naik. Berapa jumlahnya untuk n = 9, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
      en: "work(n) builds a chain, parent[i] = i - 1, then finds the root of every element without path compression. Count only the console.log() calls, one per step up. How many are there for n = 9, what is the formula for n ≥ 1, and how does it grow?",
    },
    explanation: {
      id: "Elemen i butuh i langkah, jadi totalnya 0 + 1 + ... + (n - 1) = n(n - 1) / 2. Rantai panjang adalah kasus buruk union find. Union by size dan path compression mencegahnya.",
      en: "Element i needs i steps, so the total is 0 + 1 + ... + (n - 1) = n(n - 1) / 2. A long chain is the bad case of union find. Union by size and path compression prevent it.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const parent = [0];
  for (let i = 1; i < n; i++) parent.push(i - 1);
  for (let i = 0; i < n; i++) {
    let x = i;
    while (parent[x] !== x) {
      console.log("up", x);
      x = parent[x];
    }
  }
}`,
      call: "work(n)",
      n: 9,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "union-find-1-count-groups",
    prompt: {
      id: "Ada n komputer bernomor 0 sampai n - 1. Setiap pasangan di links menghubungkan dua komputer dua arah. Tulis countGroups(n, links) yang mengembalikan banyaknya grup komputer yang saling terhubung, langsung atau lewat komputer lain. Pasangan bisa berulang, dan bisa menghubungkan komputer dengan dirinya sendiri. Jika n = 0, kembalikan 0.",
      en: "There are n computers numbered 0 to n - 1. Every pair in links connects two computers in both directions. Write countGroups(n, links), which returns how many groups of connected computers there are, directly or through other computers. Pairs can repeat, and a pair can link a computer to itself. If n = 0, return 0.",
    },
    starter: `function countGroups(n: number, links: number[][]): number {

}`,
    solution: `function countGroups(n: number, links: number[][]): number {
  const parent: number[] = [];
  for (let i = 0; i < n; i++) parent.push(i);
  function find(x: number): number {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }
  let groups = n;
  for (const [a, b] of links) {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) {
      parent[ra] = rb;
      groups--;
    }
  }
  return groups;
}`,
    explanation: {
      id: "Mulai dengan n grup, lalu kurangi satu setiap kali dua root berbeda digabungkan. Mengurangi untuk setiap pasangan salah, karena pasangan berulang atau yang membentuk siklus tidak mengurangi jumlah grup.",
      en: "Start with n groups and subtract one each time two different roots are merged. Subtracting for every pair is wrong, because a repeated pair or one that closes a cycle does not lower the number of groups.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countGroups(4, [[0, 1], [2, 3]])", expected: "2" },
        { call: "countGroups(3, [])", expected: "3" },
        { call: "countGroups(0, [])", expected: "0", hidden: true },
        { call: "countGroups(1, [[0, 0]])", expected: "1", hidden: true },
        { call: "countGroups(3, [[0, 1], [1, 2], [2, 0], [0, 1]])", expected: "1", hidden: true },
        { call: "countGroups(5, [[0, 1], [2, 3], [1, 3]])", expected: "2", hidden: true },
      ],
    },
  },
];

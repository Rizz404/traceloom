import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "union-find-1-naive-link",
    prompt: {
      id: "Fungsi link di program ini langsung mengisi parent[a] = b tanpa mencari root. Tulis semua output program, satu baris per console.log().",
      en: "The link function in this program sets parent[a] = b without looking for roots. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [2, 1, 1, 0],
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
          task: { type: "output", code: `const parent = [0, 1, 2, 3, 4, 5];
function find(x: number): number {
  while (parent[x] !== x) x = parent[x];
  return x;
}
function link(a: number, b: number) {
  parent[a] = b;
}
link(${a}, ${b});
link(${a}, ${c});
console.log(parent.join(","));
${asked.map(([x, y]) => `console.log(find(${x}) === find(${y}));`).join("\n")}` },
        };
      },
    ),
  },
  {
    ...base,
    id: "union-find-1-compare-parents",
    prompt: {
      id: "Program ini membandingkan dua cara memeriksa satu grup: parent langsung dan root. Tulis semua output program, satu baris per console.log().",
      en: "This program compares two ways to check for one group: the direct parent and the root. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [0, 1, 1, 0],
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
          task: { type: "output", code: `const parent = [0, 1, 2, 3, 4, 5];
function find(x: number): number {
  while (parent[x] !== x) x = parent[x];
  return x;
}
function union(a: number, b: number) {
  parent[find(a)] = find(b);
}
union(${a}, ${b});
union(${b}, ${c});
union(${d}, ${c});
console.log(parent.join(","));
${asked.map(([x, y]) => `console.log(parent[${x}] === parent[${y}], find(${x}) === find(${y}));`).join("\n")}` },
        };
      },
    ),
  },
  {
    ...base,
    id: "union-find-1-find-effect",
    prompt: {
      id: "find di program ini rekursif dan melakukan path compression penuh. Tulis semua output program, satu baris per console.log().",
      en: "find in this program is recursive and does full path compression. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [3, 2],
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
          task: { type: "output", code: `const parent = [${start.join(", ")}];
function find(x: number): number {
  if (parent[x] !== x) parent[x] = find(parent[x]);
  return parent[x];
}
console.log(find(${at(3)}));
console.log(parent.join(","));
console.log(find(${at(5)}));
console.log(parent.join(","));` },
        };
      },
    ),
  },
  {
    ...base,
    id: "union-find-1-halving",
    prompt: {
      id: "find ini memakai path halving: setiap node yang dikunjungi dibuat menunjuk kakeknya, lalu x melompat ke sana. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This find uses path halving: every visited node is made to point at its grandparent, then x jumps there. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [5, 3],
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
            code: `const parent = [${start.join(", ")}];
let x = ${at(6)};
while (parent[x] !== x) {
  parent[x] = parent[parent[x]];
  x = parent[x];
}
console.log(parent.join(","));`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["x", "parent"] },
              { line: 5, visit: 2, variables: ["x", "parent"] },
              { line: 7, visit: 1, variables: ["parent"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "union-find-1-by-size",
    prompt: {
      id: "Union by size: root dengan grup lebih kecil digantung di bawah root grup lebih besar. Jika sama besar, root elemen pertama pada pasangan yang menang. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Union by size: the root of the smaller group hangs under the root of the larger one. When the sizes are equal, the root of the first element of the pair wins. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [1, 2],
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
            code: `const parent = [0, 1, 2, 3, 4, 5, 6];
const size = [1, 1, 1, 1, 1, 1, 1];
function find(x: number): number {
  while (parent[x] !== x) x = parent[x];
  return x;
}
const links = [${links.map(([x, y]) => `[${x}, ${y}]`).join(", ")}];
for (const [a, b] of links) {
  let big = find(a);
  let small = find(b);
  if (big !== small) {
    if (size[big] < size[small]) [big, small] = [small, big];
    parent[small] = big;
    size[big] += size[small];
  }
  const total = size[big];
}`,
            checkpoints: [
              { line: 16, visit: 3, variables: ["total", "parent"] },
              { line: 16, visit: 4, variables: ["total", "parent"] },
              { line: 16, visit: 5, variables: ["total", "parent"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "union-find-1-height",
    prompt: {
      id: "Ada 16 elemen yang awalnya sendiri-sendiri, lalu dipanggil union dengan urutan paling buruk. Tidak ada path compression. Tinggi pohon adalah banyaknya langkah naik dari node terdalam ke root. Berapa tinggi terbesar yang bisa terjadi?",
      en: "There are 16 elements, each alone at first, then union is called in the worst possible order. There is no path compression. The height of a tree is the number of steps up from the deepest node to the root. What is the largest height that can happen?",
    },
    choices: [
      {
        prompt: {
          id: "union hanya menjalankan parent[find(a)] = find(b)",
          en: "union only runs parent[find(a)] = find(b)",
        },
        options: [
          { id: "16", en: "16" },
          { id: "15", en: "15" },
          { id: "8", en: "8" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: {
          id: "union by size: pohon yang lebih kecil digantung di bawah yang lebih besar",
          en: "union by size: the smaller tree hangs under the larger one",
        },
        options: [
          { id: "8", en: "8" },
          { id: "15", en: "15" },
          { id: "4", en: "4" },
          { id: "1", en: "1" },
        ],
      },
    ],
    explanation: {
      id: "Tanpa aturan, setiap union bisa menambah satu tingkat sehingga jadi rantai setinggi 15. Dengan union by size, sebuah node baru turun satu tingkat kalau ukuran grupnya paling sedikit menjadi dua kali lipat. Itu hanya bisa terjadi 4 kali sampai 16.",
      en: "Without a rule, every union can add one level, which gives a chain of height 15. With union by size, a node only moves one level down when its group at least doubles. That can happen only 4 times before reaching 16.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "union-find-1-fits",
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
          { id: "Pertemanan terus bertambah, dan sering ditanya apakah dua orang terhubung", en: "Friendships keep being added, and you are often asked whether two people are connected" },
          { id: "Mencari jalur terpendek antara dua orang", en: "Finding the shortest path between two people" },
          { id: "Pertemanan sering dihapus, lalu ditanya apakah dua orang masih terhubung", en: "Friendships are often removed, then you are asked whether two people are still connected" },
        ],
      },
      {
        prompt: {
          id: "a dan b sudah satu grup. Apa akibat parent[find(a)] = find(b)?",
          en: "a and b are already in one group. What does parent[find(a)] = find(b) do?",
        },
        options: [
          { id: "Root menunjuk elemen lain sehingga terbentuk siklus", en: "The root points at another element, which makes a cycle" },
          { id: "Tidak ada yang berubah", en: "Nothing changes" },
          { id: "Jumlah grup berkurang satu", en: "The number of groups drops by one" },
        ],
      },
    ],
    explanation: {
      id: "Union find kuat untuk hubungan yang hanya bertambah dan pertanyaan terhubung atau tidak. Ia tidak menyimpan jalur dan tidak mudah memutus hubungan. Jika root keduanya sama, root itu hanya menunjuk dirinya sendiri lagi.",
      en: "Union find is strong when links are only added and the question is connected or not. It does not store paths and cannot easily remove a link. When both roots are the same, that root just points at itself again.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "union-find-1-can-be-true",
    prompt: {
      id: "Ada n variabel bernomor 0 sampai n - 1. Setiap pasangan di same berarti dua variabel nilainya sama, dan setiap pasangan di different berarti nilainya berbeda. Tulis canBeTrue(n, same, different) yang mengembalikan true jika semua aturan bisa dipenuhi sekaligus, dan false jika tidak. Kedua daftar boleh kosong, dan sebuah pasangan bisa menyebut variabel yang sama dua kali.",
      en: "There are n variables numbered 0 to n - 1. Every pair in same means the two variables have equal values, and every pair in different means their values differ. Write canBeTrue(n, same, different), which returns true when all rules can hold at once, and false otherwise. Both lists may be empty, and a pair can name the same variable twice.",
    },
    starter: `function canBeTrue(n: number, same: number[][], different: number[][]): boolean {
  return true;
}`,
    solution: `function canBeTrue(n: number, same: number[][], different: number[][]): boolean {
  const parent: number[] = [];
  for (let i = 0; i < n; i++) parent.push(i);
  function find(x: number): number {
    while (parent[x] !== x) x = parent[x];
    return x;
  }
  for (const [a, b] of same) parent[find(a)] = find(b);
  for (const [a, b] of different) {
    if (find(a) === find(b)) return false;
  }
  return true;
}`,
    explanation: {
      id: "Gabungkan dulu semua pasangan yang sama, karena kesamaan menular lewat variabel lain. Baru setelah itu periksa pasangan berbeda: kalau root-nya sama, aturannya bertentangan. Memeriksa hanya pasangan langsung di same tidak cukup.",
      en: "First merge all equal pairs, because equality carries over through other variables. Only then check the different pairs: if their roots match, the rules clash. Checking only the direct pairs in same is not enough.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canBeTrue(3, [[0,1], [1,2]], [[0,2]])", expected: "false" },
        { call: "canBeTrue(4, [[0,1], [2,3]], [[1,2]])", expected: "true" },
        { call: "canBeTrue(2, [], [])", expected: "true", hidden: true },
        { call: "canBeTrue(2, [], [[1,1]])", expected: "false", hidden: true },
        { call: "canBeTrue(4, [[0,1], [2,3], [1,2]], [[0,3]])", expected: "false", hidden: true },
        { call: "canBeTrue(5, [[0,1], [0,2], [3,4]], [[2,3], [1,4]])", expected: "true", hidden: true },
        { call: "canBeTrue(5, [[4,3], [1,0]], [[0,4], [3,4]])", expected: "false", hidden: true },
        { call: "canBeTrue(3, [[0,1], [0,2]], [[1,2]])", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "union-find-1-fix-size",
    prompt: {
      id: "groupSize(n, links, x) harus mengembalikan banyaknya elemen di grup yang berisi x. Elemen bernomor 0 sampai n - 1 dan x selalu salah satunya. Pasangan di links bisa berulang atau menghubungkan elemen dengan dirinya sendiri. Temukan dan perbaiki bug-nya.",
      en: "groupSize(n, links, x) should return the number of elements in the group that holds x. Elements are numbered 0 to n - 1 and x is always one of them. A pair in links can repeat or link an element to itself. Find and fix the bug.",
    },
    starter: `function groupSize(n: number, links: number[][], x: number): number {
  const parent: number[] = [];
  const size: number[] = [];
  for (let i = 0; i < n; i++) {
    parent.push(i);
    size.push(1);
  }
  function find(v: number): number {
    while (parent[v] !== v) v = parent[v];
    return v;
  }
  for (const [a, b] of links) {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) {
      parent[rb] = ra;
      size[ra] += size[rb];
    }
  }
  return size[x];
}`,
    solution: `function groupSize(n: number, links: number[][], x: number): number {
  const parent: number[] = [];
  const size: number[] = [];
  for (let i = 0; i < n; i++) {
    parent.push(i);
    size.push(1);
  }
  function find(v: number): number {
    while (parent[v] !== v) v = parent[v];
    return v;
  }
  for (const [a, b] of links) {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) {
      parent[rb] = ra;
      size[ra] += size[rb];
    }
  }
  return size[find(x)];
}`,
    explanation: {
      id: "size hanya diperbarui di root. Nilai pada elemen yang sudah digantung adalah angka lama, jadi cari dulu root dari x, lalu baca size di sana.",
      en: "size is only updated at roots. The value at an element that has been hung under another is an old number, so first find the root of x, then read size there.",
    },
    task: {
      type: "code",
      tests: [
        { call: "groupSize(4, [[0,1], [1,2]], 2)", expected: "3" },
        { call: "groupSize(3, [[0,1]], 0)", expected: "2" },
        { call: "groupSize(1, [], 0)", expected: "1", hidden: true },
        { call: "groupSize(4, [[0,1]], 3)", expected: "1", hidden: true },
        { call: "groupSize(5, [[0,1], [2,3], [1,3]], 3)", expected: "4", hidden: true },
        { call: "groupSize(3, [[0,1], [1,0], [0,0]], 1)", expected: "2", hidden: true },
      ],
    },
  },
];

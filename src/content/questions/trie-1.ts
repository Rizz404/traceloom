import type { Question } from "../types";

const base = { version: 1, level: "trie-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const trie1: Question[] = [
  {
    ...base,
    id: "trie-1-new-nodes",
    prompt: predict,
    explanation: {
      id: "Huruf yang jalurnya sudah ada tidak membuat node baru. \"to\" membuat 2 node, \"tea\" memakai ulang t lalu membuat 2, dan \"ten\" memakai ulang t dan e lalu membuat 1. Kesalahan umum adalah menghitung satu node per huruf.",
      en: "A letter whose path already exists creates no new node. \"to\" creates 2 nodes, \"tea\" reuses t and creates 2, and \"ten\" reuses t and e and creates 1. The common mistake is to count one node per letter.",
    },
    task: {
      type: "output",
      code: `const root = { next: {}, end: false };
function insert(word: string): number {
  let node = root;
  let created = 0;
  for (const ch of word) {
    if (!node.next[ch]) {
      node.next[ch] = { next: {}, end: false };
      created++;
    }
    node = node.next[ch];
  }
  node.end = true;
  return created;
}
console.log("to", insert("to"));
console.log("tea", insert("tea"));
console.log("ten", insert("ten"));`,
    },
  },
  {
    ...base,
    id: "trie-1-node-count",
    prompt: {
      id: "Kata \"car\", \"care\", \"cat\", dan \"dog\" dimasukkan ke trie kosong. Satu node mewakili satu huruf pada satu jalur. Berapa jumlah node, tanpa menghitung root?",
      en: "The words \"car\", \"care\", \"cat\" and \"dog\" are inserted into an empty trie. One node stands for one letter on one path. How many nodes are there, not counting the root?",
    },
    choices: [
      {
        prompt: { id: "Jumlah node", en: "Number of nodes" },
        options: [
          { id: "4", en: "4" },
          { id: "13", en: "13" },
          { id: "8", en: "8" },
          { id: "10", en: "10" },
        ],
      },
    ],
    explanation: {
      id: "\"car\" membuat c, a, r. \"care\" hanya menambah e, \"cat\" hanya menambah t, dan \"dog\" menambah d, o, g. Totalnya 8, bukan 13 huruf, karena prefix yang sama disimpan sekali.",
      en: "\"car\" creates c, a, r. \"care\" adds only e, \"cat\" adds only t, and \"dog\" adds d, o, g. The total is 8, not the 13 letters, because a shared prefix is stored once.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "trie-1-insert-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "\"in\" membuat node i dan n. \"inn\" berjalan lewat keduanya, lalu membuat n kedua sebagai node ketiga. \"it\" hanya membuat t, sehingga created menjadi 4.",
      en: "\"in\" creates the nodes i and n. \"inn\" walks through both and then creates a second n as the third node. \"it\" creates only t, so created becomes 4.",
    },
    task: {
      type: "trace",
      code: `const root = { next: {}, end: false };
let created = 0;
function insert(word: string) {
  let node = root;
  for (const ch of word) {
    if (!node.next[ch]) {
      node.next[ch] = { next: {}, end: false };
      created++;
    }
    node = node.next[ch];
  }
  node.end = true;
}
insert("in");
insert("inn");
insert("it");
console.log(created);`,
      checkpoints: [
        { line: 8, visit: 3, variables: ["word", "ch", "created"] },
        { line: 8, visit: 4, variables: ["word", "ch", "created"] },
      ],
    },
  },
  {
    ...base,
    id: "trie-1-search-prefix",
    prompt: predict,
    explanation: {
      id: "walk hanya memeriksa apakah jalurnya ada. search juga meminta tanda end, jadi \"su\" adalah prefix tetapi bukan kata. \"sun\" adalah kata walaupun jalurnya berlanjut ke \"sunny\".",
      en: "walk only checks whether the path exists. search also requires the end mark, so \"su\" is a prefix but not a word. \"sun\" is a word even though its path goes on to \"sunny\".",
    },
    task: {
      type: "output",
      code: `const root = { next: {}, end: false };
for (const word of ["sun", "sunny"]) {
  let node = root;
  for (const ch of word) {
    node.next[ch] ??= { next: {}, end: false };
    node = node.next[ch];
  }
  node.end = true;
}
function walk(text: string) {
  let node = root;
  for (const ch of text) {
    if (!node.next[ch]) return null;
    node = node.next[ch];
  }
  return node;
}
const search = (w: string) => walk(w)?.end === true;
console.log(walk("su") !== null, search("su"));
console.log(search("sun"), search("sunn"));
console.log(walk("sunx") !== null);`,
    },
  },
  {
    ...base,
    id: "trie-1-visit-count",
    prompt: {
      id: "work(n) memasukkan kata \"a\", \"aa\", dan seterusnya sampai huruf a sebanyak n. Hitung hanya pemanggilan console.log(), yaitu satu per huruf yang dilewati. Berapa jumlahnya untuk n = 10, apa rumusnya, dan bagaimana pertumbuhannya terhadap n?",
      en: "work(n) inserts the words \"a\", \"aa\" and so on up to n letters a. Count only the console.log() calls, one per letter walked. How many are there for n = 10, what is the formula, and how does it grow with n?",
    },
    explanation: {
      id: "Kata ke-i punya i huruf, jadi totalnya 1 + 2 + ... + n = n(n + 1) / 2. Node baru hanya n, tetapi setiap insert tetap berjalan dari root. Biaya insert mengikuti panjang kata, bukan jumlah node baru.",
      en: "Word number i has i letters, so the total is 1 + 2 + ... + n = n(n + 1) / 2. Only n new nodes are created, but every insert still walks from the root. The cost of an insert follows the word length, not the number of new nodes.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const root = { next: {} };
  for (let i = 1; i <= n; i++) {
    let node = root;
    for (const ch of "a".repeat(i)) {
      console.log("walk", ch);
      node.next[ch] ??= { next: {} };
      node = node.next[ch];
    }
  }
}`,
      call: "work(n)",
      n: 10,
      formula: "n*(n+1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "trie-1-count-words",
    prompt: {
      id: "Setiap node trie berbentuk { next, end }. Tulis countWords(root, prefix) yang mengembalikan banyaknya kata tersimpan yang diawali prefix. Kata yang sama dengan prefix ikut dihitung, dan kata yang dimasukkan dua kali dihitung sekali. Prefix kosong berarti semua kata. Jika prefix tidak ada, kembalikan 0. Jangan ubah trie.",
      en: "Every trie node has the shape { next, end }. Write countWords(root, prefix), which returns how many stored words start with prefix. A word equal to the prefix counts, and a word inserted twice counts once. An empty prefix means all words. If the prefix does not exist, return 0. Do not change the trie.",
    },
    starter: `function build(words: string[]) {
  const root = { next: {}, end: false };
  for (const word of words) {
    let node = root;
    for (const ch of word) {
      node.next[ch] ??= { next: {}, end: false };
      node = node.next[ch];
    }
    node.end = true;
  }
  return root;
}
function countWords(root, prefix: string): number {

}`,
    solution: `function build(words: string[]) {
  const root = { next: {}, end: false };
  for (const word of words) {
    let node = root;
    for (const ch of word) {
      node.next[ch] ??= { next: {}, end: false };
      node = node.next[ch];
    }
    node.end = true;
  }
  return root;
}
function countWords(root, prefix: string): number {
  let node = root;
  for (const ch of prefix) {
    if (!node.next[ch]) return 0;
    node = node.next[ch];
  }
  function count(current): number {
    let total = current.end ? 1 : 0;
    for (const child of Object.values(current.next)) total += count(child);
    return total;
  }
  return count(node);
}`,
    explanation: {
      id: "Pertama, jalan mengikuti huruf prefix. Lalu hitung semua node bertanda end di subtree itu, termasuk node tempat kamu berhenti. Menghitung node atau daun saja salah, karena sebuah kata bisa berakhir di tengah jalur.",
      en: "First, walk along the letters of the prefix. Then count every node marked end in that subtree, including the node where you stopped. Counting all nodes or only leaves is wrong, because a word can end in the middle of a path.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'countWords(build(["car", "cart", "cat", "dog"]), "ca")', expected: "3" },
        { call: 'countWords(build(["car", "dog"]), "x")', expected: "0" },
        { call: 'countWords(build([]), "")', expected: "0", hidden: true },
        { call: 'countWords(build(["go", "gone", "go"]), "go")', expected: "2", hidden: true },
        { call: 'countWords(build(["a", "ab", "b"]), "")', expected: "3", hidden: true },
        { call: 'countWords(build(["pin"]), "pine")', expected: "0", hidden: true },
      ],
    },
  },
];

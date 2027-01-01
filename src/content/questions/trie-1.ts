import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "trie-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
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
  {
    ...base,
    id: "trie-1-overwrite",
    prompt: {
      id: "insert di program ini tidak memeriksa apakah anak sudah ada. Tulis semua output program, satu baris per console.log().",
      en: "insert in this program does not check whether a child already exists. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [0, 0, 0],
      (int) => [int(0, 5), int(0, 4), int(0, 2)],
      ([p, o, r]) => {
        const [first, second] = [["car", "cat"], ["bed", "bee"], ["pin", "pig"], ["sun", "sum"], ["map", "mat"], ["dot", "dog"]][p];
        const other = ["fox", "owl", "yak", "kit", "hen"][o];
        const all = [first, other, second];
        const asked = [...all.slice(r), ...all.slice(0, r)].map((w) => `"${w}"`).join(", ");
        return {
          explanation: {
            id: `Saat "${second}" dimasukkan, node ${first[0]} di root diganti node baru yang kosong, sehingga seluruh cabang "${first}" hilang. Jadi hanya "${first}" yang false. "${other}" aman karena huruf pertamanya berbeda. Buat anak hanya jika belum ada.`,
            en: `When "${second}" is inserted, the ${first[0]} node under the root is replaced by a new empty node, so the whole "${first}" branch is lost. So only "${first}" is false. "${other}" is safe because its first letter differs. Create a child only when it is missing.`,
          },
          task: {
            type: "output",
            code: `const root = { next: {}, end: false };
function insert(word: string) {
  let node = root;
  for (const ch of word) {
    node.next[ch] = { next: {}, end: false };
    node = node.next[ch];
  }
  node.end = true;
}
function has(word: string) {
  let node = root;
  for (const ch of word) {
    if (!node.next[ch]) return false;
    node = node.next[ch];
  }
  return node.end;
}
insert("${first}");
insert("${other}");
insert("${second}");
for (const w of [${asked}]) console.log(w, has(w));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "trie-1-subtree",
    prompt: {
      id: "has menerima node awal mana pun, bukan hanya root. Tulis semua output program, satu baris per console.log().",
      en: "has accepts any starting node, not only the root. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [0, 0, 0, 0, 1],
      (int) => [int(0, 4), int(0, 3), int(0, 3), int(0, 1), int(0, 3)],
      ([s, i, j, whole, turn]) => {
        const stem = ["ca", "be", "pi", "su", "mo"][s];
        const letter = ["r", "t", "n", "d"][i];
        const tail = ["ld", "st", "mp", "ke"][j];
        const words = [stem + letter, stem + tail, ...(whole ? [stem] : [])];
        const queries = [letter, stem + letter, tail[0], ""];
        const asked = [...queries.slice(turn), ...queries.slice(0, turn)];
        return {
          explanation: {
            id: `Node di ujung "${stem}" adalah root dari trie kecil berisi sisa huruf. Dari sana "${letter}" ditemukan, "${stem + letter}" tidak, karena huruf "${stem}" sudah dilewati. "${tail[0]}" hanya prefix dari "${tail}". Teks kosong memeriksa end milik node itu, yaitu ${whole === 1}.`,
            en: `The node at the end of "${stem}" is the root of a small trie holding the remaining letters. From there "${letter}" is found and "${stem + letter}" is not, because the letters of "${stem}" are already used. "${tail[0]}" is only a prefix of "${tail}". The empty text checks the end mark of that node, which is ${whole === 1}.`,
          },
          task: {
            type: "output",
            code: `const root = { next: {}, end: false };
for (const word of [${words.map((w) => `"${w}"`).join(", ")}]) {
  let node = root;
  for (const ch of word) {
    node.next[ch] ??= { next: {}, end: false };
    node = node.next[ch];
  }
  node.end = true;
}
function has(start, text: string) {
  let node = start;
  for (const ch of text) {
    if (!node.next[ch]) return false;
    node = node.next[ch];
  }
  return node.end;
}
const sub = root.next["${stem[0]}"].next["${stem[1]}"];
${asked.map((q) => `console.log(has(sub, "${q}"));`).join("\n")}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "trie-1-word-count",
    prompt: {
      id: "Di trie ini setiap node menyimpan count, bukan end. Tulis semua output program, satu baris per console.log().",
      en: "In this trie every node stores count instead of end. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [0, 0, 1, 1],
      (int) => [int(0, 5), int(0, 3), int(1, 2), int(1, 2)],
      ([w, e, q, more]) => {
        const word = ["to", "an", "in", "do", "be", "go"][w];
        const long = word + ["p", "t", "g", "n"][e];
        const r = q + more;
        const inserts = [long, ...Array(r).fill(word), ...Array(q - 1).fill(long)];
        return {
          explanation: {
            id: `count hanya naik di node terakhir sebuah kata. Jadi "${word}" dihitung ${r} kali, bukan ${r + q}, walaupun "${long}" melewatinya. "${word[0]}" hanya dilewati, jadi 0, dan "${long}s" tidak punya jalur, jadi juga 0.`,
            en: `count only grows at the last node of a word. So "${word}" is counted ${r} times, not ${r + q}, although "${long}" passes through it. "${word[0]}" is only passed through, so it is 0, and "${long}s" has no path, so it is 0 too.`,
          },
          task: {
            type: "output",
            code: `const root = { next: {}, count: 0 };
for (const word of [${inserts.map((x) => `"${x}"`).join(", ")}]) {
  let node = root;
  for (const ch of word) {
    node.next[ch] ??= { next: {}, count: 0 };
    node = node.next[ch];
  }
  node.count++;
}
function countOf(word: string) {
  let node = root;
  for (const ch of word) {
    if (!node.next[ch]) return 0;
    node = node.next[ch];
  }
  return node.count;
}
console.log(countOf("${word}"));
console.log(countOf("${long}"));
console.log(countOf("${word[0]}"));
console.log(countOf("${long}s"));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "trie-1-common-prefix",
    prompt: {
      id: "Program ini mencari awalan bersama terpanjang dari semua kata. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program finds the longest beginning shared by all words. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [0, 0, 0],
      (int) => [int(0, 5), int(0, 3), int(0, 2)],
      ([s, i, j]) => {
        const stem = ["pla", "tra", "sto", "gre", "bra", "cri"][s];
        const one = stem + ["n", "t", "m", "p"][i];
        const two = one + ["e", "s", "y"][j];
        return {
          explanation: {
            id: `Ketiga kata berada di satu jalur tanpa cabang. Loop tetap berhenti di "${stem}", karena node itu bertanda end: kata "${stem}" selesai di sana, jadi awalan yang lebih panjang tidak dimiliki semua kata. Tanpa memeriksa end, hasilnya menjadi "${two}".`,
            en: `All three words lie on one path without a fork. The loop still stops at "${stem}", because that node is marked end: the word "${stem}" ends there, so no longer beginning is shared by all words. Without checking end, the result would be "${two}".`,
          },
          task: {
            type: "trace",
            code: `const root = { next: {}, end: false };
const words = ["${two}", "${stem}", "${one}"];
for (const word of words) {
  let node = root;
  for (const ch of word) {
    node.next[ch] ??= { next: {}, end: false };
    node = node.next[ch];
  }
  node.end = true;
}
let node = root;
let prefix = "";
for (const ch of words[0]) {
  if (Object.keys(node.next).length !== 1 || node.end) break;
  node = node.next[ch];
  prefix += ch;
}
console.log(prefix);`,
            checkpoints: [
              { line: 16, visit: 1, variables: ["ch", "prefix"] },
              { line: 16, visit: 2, variables: ["ch", "prefix"] },
              { line: 18, visit: 1, variables: ["prefix"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "trie-1-unique-prefix",
    prompt: {
      id: "Setiap node menyimpan pass, yaitu banyaknya kata yang melewatinya. Program mencari awalan terpendek yang hanya dimiliki satu kata. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Every node stores pass, the number of words that go through it. The program finds the shortest beginning that only one word has. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [0, 0, 0, 0, 0, 2],
      (int) => [int(0, 4), int(0, 1), int(0, 2), int(0, 3), int(0, 1), int(1, 3)],
      ([s, a, b, t, extra, others]) => {
        const first = ["s", "m", "p", "b", "t"][s];
        const vowel = ["a", "o"][a];
        const other = ["i", "u", "e"][b];
        const tails = ["n", "r", "p", "g"];
        const same = Array.from({ length: 2 + extra }, (_, k) => first + vowel + tails[(t + k) % 4]);
        const words = [...same, ...tails.slice(0, others).map((x) => first + other + x)];
        const target = same[0];
        return {
          explanation: {
            id: `"${first}" dilewati ${words.length} kata dan "${first + vowel}" dilewati ${same.length} kata, jadi keduanya belum cukup. Di "${target}" pass menjadi 1 dan loop berhenti. pass menghitung kata, bukan banyaknya anak.`,
            en: `${words.length} words go through "${first}" and ${same.length} go through "${first + vowel}", so neither is enough. At "${target}" pass becomes 1 and the loop stops. pass counts words, not children.`,
          },
          task: {
            type: "trace",
            code: `const root = { next: {}, pass: 0 };
for (const word of [${words.map((w) => `"${w}"`).join(", ")}]) {
  let node = root;
  for (const ch of word) {
    node.next[ch] ??= { next: {}, pass: 0 };
    node = node.next[ch];
    node.pass++;
  }
}
let node = root;
let prefix = "";
for (const ch of "${target}") {
  node = node.next[ch];
  prefix += ch;
  const shared = node.pass;
  if (shared === 1) break;
}
console.log(prefix);`,
            checkpoints: [
              { line: 15, visit: 1, variables: ["prefix", "shared"] },
              { line: 15, visit: 2, variables: ["prefix", "shared"] },
              { line: 15, visit: 3, variables: ["prefix", "shared"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "trie-1-remove",
    prompt: {
      id: "Menghapus kata dari trie: matikan tanda end di node terakhirnya, lalu dari bawah ke atas hapus node yang tidak punya anak dan tidak bertanda end. Trie berisi \"sea\", \"seat\", \"set\", dan \"ox\". Setiap pertanyaan mulai dari trie lengkap itu. Berapa node yang dihapus?",
      en: "To remove a word from a trie: clear the end mark on its last node, then from the bottom up delete nodes that have no child and no end mark. The trie holds \"sea\", \"seat\", \"set\" and \"ox\". Each question starts from that full trie. How many nodes are deleted?",
    },
    choices: [
      { prompt: { id: "Menghapus \"sea\"", en: "Removing \"sea\"" }, options: options("3", "0", "1") },
      { prompt: { id: "Menghapus \"set\"", en: "Removing \"set\"" }, options: options("1", "3", "2") },
    ],
    explanation: {
      id: "Node a pada \"sea\" masih punya anak t untuk \"seat\", jadi tidak ada node yang dihapus, hanya tanda end. Untuk \"set\", node t terakhir tidak punya anak sehingga dihapus, tetapi e masih dipakai kata lain.",
      en: "The a node of \"sea\" still has the child t for \"seat\", so no node is deleted, only the end mark. For \"set\", its t node has no child and is deleted, but e is still used by other words.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "trie-1-cost",
    prompt: {
      id: "Sebuah struktur menyimpan N kata. Jawab dua pertanyaan ini.",
      en: "A structure stores N words. Answer these two questions.",
    },
    choices: [
      {
        prompt: {
          id: "Dengan trie, waktu memeriksa apakah ada kata yang diawali prefix sepanjang P huruf",
          en: "With a trie, the time to check whether some word starts with a prefix of P letters",
        },
        options: options("O(N)", "O(N * P)", "O(P)"),
      },
      {
        prompt: { id: "Untuk tugas mana Set biasa sudah cukup?", en: "For which task is a plain Set enough?" },
        options: [
          { id: "Memberi saran kata saat pengguna sedang mengetik", en: "Suggesting words while the user is typing" },
          { id: "Memeriksa apakah sebuah username lengkap sudah dipakai", en: "Checking whether a whole username is already taken" },
          { id: "Menghitung kata yang diawali prefix tertentu", en: "Counting the words that begin with a given prefix" },
        ],
      },
    ],
    explanation: {
      id: "Trie hanya berjalan satu node per huruf prefix, jadi jumlah kata N tidak berpengaruh. Set mencari teks yang sama persis dengan cepat, tetapi untuk prefix ia harus memeriksa kata satu per satu.",
      en: "A trie walks only one node per letter of the prefix, so the number of words N does not matter. A Set finds an exact text quickly, but for a prefix it has to check the words one by one.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "trie-1-longest-stored",
    prompt: {
      id: "Setiap node trie berbentuk { next, end }. Tulis longestStored(root, text) yang mengembalikan kata tersimpan terpanjang yang menjadi awalan text. Jika tidak ada, kembalikan string kosong. text boleh kosong. Jangan ubah trie.",
      en: "Every trie node has the shape { next, end }. Write longestStored(root, text), which returns the longest stored word that text starts with. If there is none, return an empty string. text may be empty. Do not change the trie.",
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
function longestStored(root, text: string): string {
  return "";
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
function longestStored(root, text: string): string {
  let node = root;
  let path = "";
  let best = "";
  for (const ch of text) {
    if (!node.next[ch]) break;
    node = node.next[ch];
    path += ch;
    if (node.end) best = path;
  }
  return best;
}`,
    explanation: {
      id: "Ikuti huruf text sambil mengingat awalan terakhir yang bertanda end. Saat jalur putus, jawabannya adalah yang diingat itu, bukan seluruh jalur yang sudah dilewati.",
      en: "Follow the letters of text and remember the last beginning that is marked end. When the path breaks, the answer is what you remembered, not the whole path you walked.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'longestStored(build(["in", "inter", "to"]), "internet")', expected: '"inter"' },
        { call: 'longestStored(build(["in", "inter"]), "index")', expected: '"in"' },
        { call: 'longestStored(build(["car"]), "ca")', expected: '""', hidden: true },
        { call: 'longestStored(build(["a", "abc"]), "abz")', expected: '"a"', hidden: true },
        { call: 'longestStored(build(["dog"]), "")', expected: '""', hidden: true },
        { call: 'longestStored(build([]), "sun")', expected: '""', hidden: true },
        { call: 'longestStored(build(["sun"]), "sun")', expected: '"sun"', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "trie-1-fix-wildcard",
    prompt: {
      id: "matches(node, pattern) harus mengembalikan true jika ada kata tersimpan yang cocok dengan pattern. Huruf ? cocok dengan tepat satu huruf apa pun, dan panjangnya harus sama. Temukan dan perbaiki bug-nya.",
      en: "matches(node, pattern) should return true when some stored word fits pattern. The character ? fits exactly one letter of any kind, and the lengths must be equal. Find and fix the bug.",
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
function matches(node, pattern: string): boolean {
  if (pattern === "") return node.end;
  const ch = pattern[0];
  if (ch === "?") {
    for (const child of Object.values(node.next)) {
      return matches(child, pattern.slice(1));
    }
    return false;
  }
  if (!node.next[ch]) return false;
  return matches(node.next[ch], pattern.slice(1));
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
function matches(node, pattern: string): boolean {
  if (pattern === "") return node.end;
  const ch = pattern[0];
  if (ch === "?") {
    for (const child of Object.values(node.next)) {
      if (matches(child, pattern.slice(1))) return true;
    }
    return false;
  }
  if (!node.next[ch]) return false;
  return matches(node.next[ch], pattern.slice(1));
}`,
    explanation: {
      id: "Kode awal langsung mengembalikan hasil anak pertama, sehingga anak lain tidak pernah dicoba. Berhenti hanya saat ada anak yang cocok. false baru boleh dikembalikan setelah semua anak gagal.",
      en: "The starting code returns the result of the first child right away, so the other children are never tried. Stop early only when a child fits. false may be returned only after every child has failed.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'matches(build(["an", "it"]), "?n")', expected: "true" },
        { call: 'matches(build(["an", "it"]), "?t")', expected: "true" },
        { call: 'matches(build(["cat", "cow", "dog"]), "c?w")', expected: "true", hidden: true },
        { call: 'matches(build(["cat", "cow", "dog"]), "?og")', expected: "true", hidden: true },
        { call: 'matches(build(["cat", "cow"]), "c??s")', expected: "false", hidden: true },
        { call: 'matches(build(["cat"]), "??")', expected: "false", hidden: true },
        { call: 'matches(build([]), "?")', expected: "false", hidden: true },
      ],
    },
  },
];

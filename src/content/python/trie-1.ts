import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "trie-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};
const node = `class Node:
    def __init__(self):
        self.children = {}
        self.end = False`;
const build = `${node}

def build(words):
    root = Node()
    for word in words:
        current = root
        for ch in word:
            if ch not in current.children:
                current.children[ch] = Node()
            current = current.children[ch]
        current.end = True
    return root`;

export const trie1: LevelContent = {
  lesson: {
    level: "trie-1",
    sections: [
      {
        title: { id: "Pohon dari huruf", en: "A tree made of letters" },
        body: {
          id: "Bayangkan kamus yang disusun sebagai jalan bercabang. Dari titik awal, kamu memilih huruf pertama, lalu huruf kedua, dan seterusnya. Kata yang awalnya sama memakai jalan yang sama, lalu berpisah di huruf yang berbeda.\n\nStruktur ini disebut trie atau prefix tree. Titik awalnya adalah root, yang tidak mewakili huruf apa pun. Setiap node punya dict `children`, satu anak untuk setiap huruf lanjutan, dan sebuah tanda `end`.\n\nTanda `end` penting. Tanpanya kamu tidak bisa tahu apakah `car` memang disimpan, atau hanya bagian awal dari `cart`.",
          en: "Picture a dictionary laid out as a road that forks. From the starting point you pick the first letter, then the second, and so on. Words with the same beginning use the same road and split at the first different letter.\n\nThis structure is called a trie or prefix tree. The starting point is the root, which stands for no letter. Every node has a dict `children`, one child for each next letter, and an `end` mark.\n\nThe `end` mark matters. Without it you cannot tell whether `car` was really stored or is only the start of `cart`.",
        },
      },
      {
        title: { id: "Memasukkan dan mencari", en: "Inserting and searching" },
        body: {
          id: "Untuk insert, mulai di root. Untuk setiap huruf, buat anak jika belum ada, lalu pindah ke anak itu. Di akhir, pasang `end = True` pada node terakhir.\n\nUntuk mencari, ikuti huruf yang sama tanpa membuat apa pun. Jika ada huruf yang tidak punya anak, jawabannya tidak ada. Pencarian prefix cukup sampai di sini. Pencarian kata juga harus memeriksa `end`.\n\nKetiga operasi ini memakan waktu rata-rata `O(L)`, dengan `L` panjang teks, karena mencari satu huruf di dict rata-rata `O(1)`. Jumlah kata yang tersimpan tidak berpengaruh.",
          en: "To insert, start at the root. For each letter, create the child if it is missing, then move to it. At the end, set `end = True` on the last node.\n\nTo search, follow the same letters without creating anything. If some letter has no child, the answer is no. A prefix search stops here. A word search must also check `end`.\n\nAll three operations take `O(L)` time on average, where `L` is the length of the text, because looking up one letter in a dict is `O(1)` on average. The number of stored words does not matter.",
        },
      },
      {
        title: { id: "Contoh trace", en: "Worked trace" },
        body: {
          id: "Program memasukkan `on` dan `of`. Untuk `on`, node o belum ada sehingga dibuat, lalu node n dibuat. Baris 12 menandai n sebagai akhir kata.\n\nUntuk `of`, node o sudah ada, jadi hanya node f yang dibuat. Sekarang node o punya dua anak.\n\nBaris 15 mengambil node o. Baris 16 mencetak `['n', 'f']`, karena dict menjaga urutan key saat dimasukkan. Baris 17 mencetak `False`, karena `o` sendiri tidak pernah dimasukkan sebagai kata.",
          en: "The program inserts `on` and `of`. For `on`, node o is missing, so it is created, then node n is created. Line 12 marks n as the end of a word.\n\nFor `of`, node o already exists, so only node f is created. Now node o has two children.\n\nLine 15 gets node o. Line 16 prints `['n', 'f']`, because a dict keeps its keys in the order they were added. Line 17 prints `False`, because `o` itself was never inserted as a word.",
        },
        code: `${node}
root = Node()
def insert(word):
    current = root
    for ch in word:
        if ch not in current.children:
            current.children[ch] = Node()
        current = current.children[ch]
    current.end = True
insert("on")
insert("of")
o = root.children["o"]
print(list(o.children))
print(o.end)`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: menganggap setiap prefix sebagai kata. Kedua: lupa memasang `end`. Ketiga: membuat node baru padahal anak sudah ada, sehingga seluruh cabang lama hilang.\n\nTrie cocok saat kamu sering bertanya tentang awalan, misalnya saran kata saat mengetik. Harganya adalah memori, karena setiap huruf di jalur baru menjadi satu node dengan dict-nya sendiri. Kalau kamu hanya perlu tahu apakah sebuah kata ada, set lebih sederhana.\n\nSaat menelusuri dengan tangan, gambar root sebagai titik, lalu tambahkan cabang satu huruf demi satu. Beri lingkaran pada node yang bertanda `end`. Gambar itu langsung menunjukkan kata mana yang tersimpan.",
          en: "First mistake: treating every prefix as a word. Second: forgetting to set `end`. Third: creating a new node when the child already exists, which loses the whole old branch.\n\nA trie fits when you often ask about beginnings, such as word suggestions while typing. The price is memory, because every letter on a new path becomes a node with its own dict. If you only need to know whether a word exists, a set is simpler.\n\nWhen you trace by hand, draw the root as a dot, then add branches one letter at a time. Circle the nodes marked `end`. The drawing shows at once which words are stored.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-trie-1-new-nodes",
      prompt: predict,
      explanation: {
        id: "Huruf yang jalurnya sudah ada tidak membuat node baru. \"be\" membuat 2 node, \"bat\" memakai ulang b lalu membuat 2, dan \"bad\" memakai ulang b dan a lalu membuat 1. Kesalahan umum adalah menghitung satu node per huruf.",
        en: "A letter whose path already exists creates no new node. \"be\" creates 2 nodes, \"bat\" reuses b and creates 2, and \"bad\" reuses b and a and creates 1. The common mistake is to count one node per letter.",
      },
      task: {
        type: "output",
        code: `${node}
root = Node()
def insert(word):
    current = root
    created = 0
    for ch in word:
        if ch not in current.children:
            current.children[ch] = Node()
            created += 1
        current = current.children[ch]
    current.end = True
    return created
print("be", insert("be"))
print("bat", insert("bat"))
print("bad", insert("bad"))`,
      },
    },
    {
      ...base,
      id: "python-trie-1-node-count",
      prompt: {
        id: "Kata \"pan\", \"pant\", \"pit\", dan \"dog\" dimasukkan ke trie kosong. Satu node mewakili satu huruf pada satu jalur. Berapa jumlah node, tanpa menghitung root?",
        en: "The words \"pan\", \"pant\", \"pit\" and \"dog\" are inserted into an empty trie. One node stands for one letter on one path. How many nodes are there, not counting the root?",
      },
      choices: [
        {
          prompt: { id: "Jumlah node", en: "Number of nodes" },
          options: [
            { id: "4", en: "4" },
            { id: "13", en: "13" },
            { id: "9", en: "9" },
            { id: "10", en: "10" },
          ],
        },
      ],
      explanation: {
        id: "\"pan\" membuat p, a, n. \"pant\" hanya menambah t, \"pit\" menambah i dan t, dan \"dog\" menambah d, o, g. Totalnya 9, bukan 13 huruf, karena prefix yang sama disimpan sekali.",
        en: "\"pan\" creates p, a, n. \"pant\" adds only t, \"pit\" adds i and t, and \"dog\" adds d, o, g. The total is 9, not the 13 letters, because a shared prefix is stored once.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-trie-1-insert-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "\"up\" membuat node u dan p. \"upp\" berjalan lewat keduanya, lalu membuat p kedua sebagai node ketiga. \"us\" hanya membuat s, sehingga created menjadi 4.",
        en: "\"up\" creates the nodes u and p. \"upp\" walks through both and then creates a second p as the third node. \"us\" creates only s, so created becomes 4.",
      },
      task: {
        type: "trace",
        code: `${node}
root = Node()
created = 0
def insert(word):
    global created
    current = root
    for ch in word:
        if ch not in current.children:
            current.children[ch] = Node()
            created += 1
        current = current.children[ch]
    current.end = True
insert("up")
insert("upp")
insert("us")
print(created)`,
        checkpoints: [
          { line: 13, visit: 3, variables: ["word", "ch", "created"] },
          { line: 13, visit: 4, variables: ["word", "ch", "created"] },
        ],
      },
    },
    {
      ...base,
      id: "python-trie-1-search-prefix",
      prompt: predict,
      explanation: {
        id: "walk hanya memeriksa apakah jalurnya ada. search juga meminta tanda end, jadi \"ca\" adalah prefix tetapi bukan kata. \"cap\" adalah kata walaupun jalurnya berlanjut ke \"cape\".",
        en: "walk only checks whether the path exists. search also requires the end mark, so \"ca\" is a prefix but not a word. \"cap\" is a word even though its path goes on to \"cape\".",
      },
      task: {
        type: "output",
        code: `${build}

root = build(["cap", "cape"])

def walk(text):
    current = root
    for ch in text:
        if ch not in current.children:
            return None
        current = current.children[ch]
    return current

def search(word):
    found = walk(word)
    return found is not None and found.end

print(walk("ca") is not None, search("ca"))
print(search("cap"), search("capp"))
print(walk("capx") is not None)`,
      },
    },
    {
      ...base,
      id: "python-trie-1-visit-count",
      prompt: {
        id: "work(n) memasukkan kata \"z\", \"zz\", dan seterusnya sampai huruf z sebanyak n. Hitung hanya pemanggilan print(), yaitu satu per huruf yang dilewati. Berapa jumlahnya untuk n = 12, apa rumusnya, dan bagaimana pertumbuhannya terhadap n?",
        en: "work(n) inserts the words \"z\", \"zz\" and so on up to n letters z. Count only the print() calls, one per letter walked. How many are there for n = 12, what is the formula, and how does it grow with n?",
      },
      explanation: {
        id: "Kata ke-i punya i huruf, jadi totalnya 1 + 2 + ... + n = n(n + 1) / 2, yaitu 78 untuk n = 12. Node baru hanya n, tetapi setiap insert tetap berjalan dari root. Biaya insert mengikuti panjang kata, bukan jumlah node baru.",
        en: "Word number i has i letters, so the total is 1 + 2 + ... + n = n(n + 1) / 2, which is 78 for n = 12. Only n new nodes are created, but every insert still walks from the root. The cost of an insert follows the word length, not the number of new nodes.",
      },
      task: {
        type: "complexity",
        code: `${node}

def work(n):
    root = Node()
    for i in range(1, n + 1):
        current = root
        for ch in "z" * i:
            print("walk", ch)
            if ch not in current.children:
                current.children[ch] = Node()
            current = current.children[ch]`,
        call: "work(n)",
        n: 12,
        formula: "n*(n+1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "python-trie-1-count-words",
      prompt: {
        id: "Setiap node trie punya children (dict) dan end. Tulis count_words(root, prefix) yang mengembalikan banyaknya kata tersimpan yang diawali prefix. Kata yang sama dengan prefix ikut dihitung, dan kata yang dimasukkan dua kali dihitung sekali. Prefix kosong berarti semua kata. Jika prefix tidak ada, kembalikan 0. Jangan ubah trie.",
        en: "Every trie node has children (a dict) and end. Write count_words(root, prefix), which returns how many stored words start with prefix. A word equal to the prefix counts, and a word inserted twice counts once. An empty prefix means all words. If the prefix does not exist, return 0. Do not change the trie.",
      },
      starter: `${build}

def count_words(root, prefix):
    pass`,
      solution: `${build}

def count_words(root, prefix):
    current = root
    for ch in prefix:
        if ch not in current.children:
            return 0
        current = current.children[ch]

    def count(start):
        total = 1 if start.end else 0
        for child in start.children.values():
            total += count(child)
        return total

    return count(current)`,
      explanation: {
        id: "Pertama, jalan mengikuti huruf prefix. Lalu hitung semua node bertanda end di subtree itu, termasuk node tempat kamu berhenti. Menghitung semua node atau daun saja salah, karena sebuah kata bisa berakhir di tengah jalur.",
        en: "First, walk along the letters of the prefix. Then count every node marked end in that subtree, including the node where you stopped. Counting all nodes or only leaves is wrong, because a word can end in the middle of a path.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'count_words(build(["tea", "ten", "team", "dog"]), "te")', expected: "3" },
          { call: 'count_words(build(["tea", "dog"]), "x")', expected: "0" },
          { call: 'count_words(build([]), "")', expected: "0", hidden: true },
          { call: 'count_words(build(["in", "inn", "in"]), "in")', expected: "2", hidden: true },
          { call: 'count_words(build(["i", "it", "t"]), "")', expected: "3", hidden: true },
          { call: 'count_words(build(["map"]), "maps")', expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-trie-1-overwrite",
      prompt: {
        id: "insert di program ini tidak memeriksa apakah anak sudah ada. Tulis semua output program.",
        en: "insert in this program does not check whether a child already exists. Write everything the program prints.",
      },
      ...varying(
        [1, 1, 1],
        (int) => [int(0, 5), int(0, 4), int(0, 2)],
        ([p, o, r]) => {
          const [first, second] = [["hat", "ham"], ["red", "rex"], ["cup", "cub"], ["win", "wig"], ["log", "lot"], ["net", "new"]][p];
          const other = ["fan", "ink", "yes", "key", "sky"][o];
          const all = [first, other, second];
          const asked = [...all.slice(r), ...all.slice(0, r)].map((w) => `"${w}"`).join(", ");
          return {
            explanation: {
              id: `Saat "${second}" dimasukkan, node ${first[0]} di root diganti node baru yang kosong, sehingga seluruh cabang "${first}" hilang. Jadi hanya "${first}" yang False. "${other}" aman karena huruf pertamanya berbeda. Buat anak hanya jika belum ada.`,
              en: `When "${second}" is inserted, the ${first[0]} node under the root is replaced by a new empty node, so the whole "${first}" branch is lost. So only "${first}" is False. "${other}" is safe because its first letter differs. Create a child only when it is missing.`,
            },
            task: {
              type: "output",
              code: `${node}
root = Node()
def insert(word):
    current = root
    for ch in word:
        current.children[ch] = Node()
        current = current.children[ch]
    current.end = True
def has(word):
    current = root
    for ch in word:
        if ch not in current.children:
            return False
        current = current.children[ch]
    return current.end
insert("${first}")
insert("${other}")
insert("${second}")
for w in [${asked}]:
    print(w, has(w))`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-trie-1-subtree",
      prompt: {
        id: "has menerima node awal mana pun, bukan hanya root. Tulis semua output program.",
        en: "has accepts any starting node, not only the root. Write everything the program prints.",
      },
      ...varying(
        [1, 1, 1, 1, 1],
        (int) => [int(0, 4), int(0, 3), int(0, 3), int(0, 1), int(0, 3)],
        ([s, i, j, whole, turn]) => {
          const stem = ["ta", "re", "fi", "bu", "lo"][s];
          const letter = ["n", "p", "g", "x"][i];
          const tail = ["ke", "st", "ld", "mb"][j];
          const words = [stem + letter, stem + tail, ...(whole ? [stem] : [])];
          const flag = whole ? "True" : "False";
          const queries = [letter, stem + letter, tail[0], ""];
          const asked = [...queries.slice(turn), ...queries.slice(0, turn)];
          return {
            explanation: {
              id: `Node di ujung "${stem}" adalah root dari trie kecil berisi sisa huruf. Dari sana "${letter}" ditemukan, "${stem + letter}" tidak, karena huruf "${stem}" sudah dilewati. "${tail[0]}" hanya prefix dari "${tail}". Teks kosong memeriksa end milik node itu, yaitu ${flag}.`,
              en: `The node at the end of "${stem}" is the root of a small trie holding the remaining letters. From there "${letter}" is found and "${stem + letter}" is not, because the letters of "${stem}" are already used. "${tail[0]}" is only a prefix of "${tail}". The empty text checks the end mark of that node, which is ${flag}.`,
            },
            task: {
              type: "output",
              code: `${build}
root = build([${words.map((w) => `"${w}"`).join(", ")}])
def has(start, text):
    current = start
    for ch in text:
        if ch not in current.children:
            return False
        current = current.children[ch]
    return current.end
sub = root.children["${stem[0]}"].children["${stem[1]}"]
${asked.map((q) => `print(has(sub, "${q}"))`).join("\n")}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-trie-1-word-count",
      prompt: {
        id: "Di trie ini setiap node menyimpan count, bukan end. Tulis semua output program.",
        en: "In this trie every node stores count instead of end. Write everything the program prints.",
      },
      ...varying(
        [1, 1, 2, 1],
        (int) => [int(0, 5), int(0, 3), int(1, 2), int(1, 2)],
        ([w, e, q, more]) => {
          const word = ["be", "on", "up", "me", "so", "hi"][w];
          const long = word + ["t", "d", "n", "m"][e];
          const r = q + more;
          const inserts = [long, ...Array(r).fill(word), ...Array(q - 1).fill(long)];
          return {
            explanation: {
              id: `count hanya naik di node terakhir sebuah kata. Jadi "${word}" dihitung ${r} kali, bukan ${r + q}, walaupun "${long}" melewatinya. "${word[0]}" hanya dilewati, jadi 0, dan "${long}s" tidak punya jalur, jadi juga 0.`,
              en: `count only grows at the last node of a word. So "${word}" is counted ${r} times, not ${r + q}, although "${long}" passes through it. "${word[0]}" is only passed through, so it is 0, and "${long}s" has no path, so it is 0 too.`,
            },
            task: {
              type: "output",
              code: `class Node:
    def __init__(self):
        self.children = {}
        self.count = 0
root = Node()
for word in [${inserts.map((x) => `"${x}"`).join(", ")}]:
    current = root
    for ch in word:
        if ch not in current.children:
            current.children[ch] = Node()
        current = current.children[ch]
    current.count += 1
def count_of(word):
    current = root
    for ch in word:
        if ch not in current.children:
            return 0
        current = current.children[ch]
    return current.count
print(count_of("${word}"))
print(count_of("${long}"))
print(count_of("${word[0]}"))
print(count_of("${long}s"))`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-trie-1-common-prefix",
      prompt: {
        id: "Program ini mencari awalan bersama terpanjang dari semua kata. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program finds the longest beginning shared by all words. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 1, 1],
        (int) => [int(0, 5), int(0, 3), int(0, 2)],
        ([s, i, j]) => {
          const stem = ["fla", "dri", "spo", "cre", "blo", "sna"][s];
          const one = stem + ["n", "t", "m", "p"][i];
          const two = one + ["e", "s", "y"][j];
          return {
            explanation: {
              id: `Ketiga kata berada di satu jalur tanpa cabang. Loop tetap berhenti di "${stem}", karena node itu bertanda end: kata "${stem}" selesai di sana, jadi awalan yang lebih panjang tidak dimiliki semua kata. Tanpa memeriksa end, hasilnya menjadi "${two}".`,
              en: `All three words lie on one path without a fork. The loop still stops at "${stem}", because that node is marked end: the word "${stem}" ends there, so no longer beginning is shared by all words. Without checking end, the result would be "${two}".`,
            },
            task: {
              type: "trace",
              code: `${build}
words = ["${two}", "${stem}", "${one}"]
current = build(words)
prefix = ""
for ch in words[0]:
    if len(current.children) != 1 or current.end:
        break
    current = current.children[ch]
    prefix += ch
print(prefix)`,
              checkpoints: [
                { line: 23, visit: 1, variables: ["ch", "prefix"] },
                { line: 23, visit: 2, variables: ["ch", "prefix"] },
                { line: 24, visit: 1, variables: ["prefix"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-trie-1-unique-prefix",
      prompt: {
        id: "Setiap node menyimpan passed, yaitu banyaknya kata yang melewatinya. Program mencari awalan terpendek yang hanya dimiliki satu kata. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Every node stores passed, the number of words that go through it. The program finds the shortest beginning that only one word has. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 1, 1, 1, 1, 1],
        (int) => [int(0, 4), int(0, 1), int(0, 2), int(0, 3), int(0, 1), int(1, 3)],
        ([s, a, b, t, extra, others]) => {
          const first = ["n", "f", "h", "l", "r"][s];
          const vowel = ["a", "i"][a];
          const other = ["o", "u", "e"][b];
          const tails = ["t", "m", "d", "k"];
          const same = Array.from({ length: 2 + extra }, (_, k) => first + vowel + tails[(t + k) % 4]);
          const words = [...same, ...tails.slice(0, others).map((x) => first + other + x)];
          const target = same[0];
          return {
            explanation: {
              id: `"${first}" dilewati ${words.length} kata dan "${first + vowel}" dilewati ${same.length} kata, jadi keduanya belum cukup. Di "${target}" passed menjadi 1 dan loop berhenti. passed menghitung kata, bukan banyaknya anak.`,
              en: `${words.length} words go through "${first}" and ${same.length} go through "${first + vowel}", so neither is enough. At "${target}" passed becomes 1 and the loop stops. passed counts words, not children.`,
            },
            task: {
              type: "trace",
              code: `class Node:
    def __init__(self):
        self.children = {}
        self.passed = 0
root = Node()
for word in [${words.map((w) => `"${w}"`).join(", ")}]:
    current = root
    for ch in word:
        if ch not in current.children:
            current.children[ch] = Node()
        current = current.children[ch]
        current.passed += 1
current = root
prefix = ""
for ch in "${target}":
    current = current.children[ch]
    prefix += ch
    shared = current.passed
    if shared == 1:
        break
print(prefix)`,
              checkpoints: [
                { line: 18, visit: 1, variables: ["prefix", "shared"] },
                { line: 18, visit: 2, variables: ["prefix", "shared"] },
                { line: 18, visit: 3, variables: ["prefix", "shared"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-trie-1-remove",
      prompt: {
        id: "Menghapus kata dari trie: matikan tanda end di node terakhirnya, lalu dari bawah ke atas hapus node yang tidak punya anak dan tidak bertanda end. Trie berisi \"hat\", \"hats\", \"hip\", dan \"cow\". Setiap pertanyaan mulai dari trie lengkap itu. Berapa node yang dihapus?",
        en: "To remove a word from a trie: clear the end mark on its last node, then from the bottom up delete nodes that have no child and no end mark. The trie holds \"hat\", \"hats\", \"hip\" and \"cow\". Each question starts from that full trie. How many nodes are deleted?",
      },
      choices: [
        { prompt: { id: "Menghapus \"hat\"", en: "Removing \"hat\"" }, options: options("0", "1", "3") },
        { prompt: { id: "Menghapus \"hip\"", en: "Removing \"hip\"" }, options: options("3", "1", "2") },
      ],
      explanation: {
        id: "Node t pada \"hat\" masih punya anak s untuk \"hats\", jadi tidak ada node yang dihapus, hanya tanda end. Untuk \"hip\", node p lalu i dihapus karena tidak punya anak lagi, tetapi h masih dipakai \"hat\".",
        en: "The t node of \"hat\" still has the child s for \"hats\", so no node is deleted, only the end mark. For \"hip\", p and then i are deleted because they have no child left, but h is still used by \"hat\".",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "python-trie-1-cost",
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
          options: options("O(P)", "O(N)", "O(N * P)"),
        },
        {
          prompt: { id: "Untuk tugas mana set biasa sudah cukup?", en: "For which task is a plain set enough?" },
          options: [
            { id: "Mendaftar nomor telepon yang diawali kode wilayah tertentu", en: "Listing the phone numbers that begin with an area code" },
            { id: "Menampilkan saran pencarian dari huruf yang sudah diketik", en: "Showing search suggestions from the letters typed so far" },
            { id: "Memeriksa apakah sebuah email lengkap sudah terdaftar", en: "Checking whether a whole email address is already registered" },
          ],
        },
      ],
      explanation: {
        id: "Trie hanya berjalan satu node per huruf prefix, jadi jumlah kata N tidak berpengaruh. set mencari teks yang sama persis dengan cepat, tetapi untuk prefix ia harus memeriksa kata satu per satu.",
        en: "A trie walks only one node per letter of the prefix, so the number of words N does not matter. A set finds an exact text quickly, but for a prefix it has to check the words one by one.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "python-trie-1-longest-stored",
      prompt: {
        id: "Setiap node trie punya children (dict) dan end. Tulis longest_stored(root, text) yang mengembalikan kata tersimpan terpanjang yang menjadi awalan text. Jika tidak ada, kembalikan string kosong. text boleh kosong. Jangan ubah trie.",
        en: "Every trie node has children (a dict) and end. Write longest_stored(root, text), which returns the longest stored word that text starts with. If there is none, return an empty string. text may be empty. Do not change the trie.",
      },
      starter: `${build}

def longest_stored(root, text):
    return ""`,
      solution: `${build}

def longest_stored(root, text):
    current = root
    path = ""
    best = ""
    for ch in text:
        if ch not in current.children:
            break
        current = current.children[ch]
        path += ch
        if current.end:
            best = path
    return best`,
      explanation: {
        id: "Ikuti huruf text sambil mengingat awalan terakhir yang bertanda end. Saat jalur putus, jawabannya adalah yang diingat itu, bukan seluruh jalur yang sudah dilewati.",
        en: "Follow the letters of text and remember the last beginning that is marked end. When the path breaks, the answer is what you remembered, not the whole path you walked.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'longest_stored(build(["on", "onto", "up"]), "ontology")', expected: '"onto"' },
          { call: 'longest_stored(build(["on", "onto"]), "only")', expected: '"on"' },
          { call: 'longest_stored(build(["bus"]), "bu")', expected: '""', hidden: true },
          { call: 'longest_stored(build(["i", "ice"]), "icy")', expected: '"i"', hidden: true },
          { call: 'longest_stored(build(["cat"]), "")', expected: '""', hidden: true },
          { call: 'longest_stored(build([]), "map")', expected: '""', hidden: true },
          { call: 'longest_stored(build(["map"]), "map")', expected: '"map"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-trie-1-fix-wildcard",
      prompt: {
        id: "matches(node, pattern) harus mengembalikan True jika ada kata tersimpan yang cocok dengan pattern. Huruf ? cocok dengan tepat satu huruf apa pun, dan panjangnya harus sama. Temukan dan perbaiki bug-nya.",
        en: "matches(node, pattern) should return True when some stored word fits pattern. The character ? fits exactly one letter of any kind, and the lengths must be equal. Find and fix the bug.",
      },
      starter: `${build}

def matches(node, pattern):
    if pattern == "":
        return node.end
    ch = pattern[0]
    if ch == "?":
        for child in node.children.values():
            return matches(child, pattern[1:])
        return False
    if ch not in node.children:
        return False
    return matches(node.children[ch], pattern[1:])`,
      solution: `${build}

def matches(node, pattern):
    if pattern == "":
        return node.end
    ch = pattern[0]
    if ch == "?":
        for child in node.children.values():
            if matches(child, pattern[1:]):
                return True
        return False
    if ch not in node.children:
        return False
    return matches(node.children[ch], pattern[1:])`,
      explanation: {
        id: "Kode awal langsung mengembalikan hasil anak pertama, sehingga anak lain tidak pernah dicoba. Berhenti hanya saat ada anak yang cocok. False baru boleh dikembalikan setelah semua anak gagal.",
        en: "The starting code returns the result of the first child right away, so the other children are never tried. Stop early only when a child fits. False may be returned only after every child has failed.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'matches(build(["of", "up"]), "?f")', expected: "True" },
          { call: 'matches(build(["of", "up"]), "?p")', expected: "True" },
          { call: 'matches(build(["bed", "bag", "fox"]), "b?g")', expected: "True", hidden: true },
          { call: 'matches(build(["bed", "bag", "fox"]), "?ox")', expected: "True", hidden: true },
          { call: 'matches(build(["bed", "bag"]), "b??s")', expected: "False", hidden: true },
          { call: 'matches(build(["bed"]), "??")', expected: "False", hidden: true },
          { call: 'matches(build([]), "?")', expected: "False", hidden: true },
        ],
      },
    },
  ],
};

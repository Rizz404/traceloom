import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "trie-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};
const node = `class Node {
    Map<Character, Node> children = new HashMap<>();
    boolean end;
}`;
const build = `${node}

Node build(List<String> words) {
    Node root = new Node();
    for (String word : words) {
        Node current = root;
        for (char ch : word.toCharArray()) {
            if (!current.children.containsKey(ch)) {
                current.children.put(ch, new Node());
            }
            current = current.children.get(ch);
        }
        current.end = true;
    }
    return root;
}`;

export const trie1: LevelContent = {
  lesson: {
    level: "trie-1",
    sections: [
      {
        title: { id: "Pohon dari huruf", en: "A tree made of letters" },
        body: {
          id: "Bayangkan kamus yang disusun sebagai jalan bercabang. Dari titik awal, kamu memilih huruf pertama, lalu huruf kedua, dan seterusnya. Kata yang awalnya sama memakai jalan yang sama, lalu berpisah di huruf yang berbeda.\n\nStruktur ini disebut trie atau prefix tree. Titik awalnya adalah root, yang tidak mewakili huruf apa pun. Setiap node punya map `children`, satu anak untuk setiap huruf lanjutan, dan sebuah tanda `end`.\n\nTanda `end` penting. Tanpanya kamu tidak bisa tahu apakah `car` memang disimpan, atau hanya bagian awal dari `cart`.",
          en: "Picture a dictionary laid out as a road that forks. From the starting point you pick the first letter, then the second, and so on. Words with the same beginning use the same road and split at the first different letter.\n\nThis structure is called a trie or prefix tree. The starting point is the root, which stands for no letter. Every node has a map `children`, one child for each next letter, and an `end` mark.\n\nThe `end` mark matters. Without it you cannot tell whether `car` was really stored or is only the start of `cart`.",
        },
      },
      {
        title: { id: "Memasukkan dan mencari", en: "Inserting and searching" },
        body: {
          id: "Untuk insert, mulai di root. Untuk setiap huruf, buat anak jika belum ada, lalu pindah ke anak itu. Di akhir, pasang `end = true` pada node terakhir.\n\nUntuk mencari, ikuti huruf yang sama tanpa membuat apa pun. Jika ada huruf yang tidak punya anak, jawabannya tidak ada. Pencarian prefix cukup sampai di sini. Pencarian kata juga harus memeriksa `end`.\n\nKetiga operasi ini memakan waktu rata-rata `O(L)`, dengan `L` panjang teks, karena mencari satu huruf di `HashMap` rata-rata `O(1)`. Jumlah kata yang tersimpan tidak berpengaruh.",
          en: "To insert, start at the root. For each letter, create the child if it is missing, then move to it. At the end, set `end = true` on the last node.\n\nTo search, follow the same letters without creating anything. If some letter has no child, the answer is no. A prefix search stops here. A word search must also check `end`.\n\nAll three operations take `O(L)` time on average, where `L` is the length of the text, because looking up one letter in a `HashMap` is `O(1)` on average. The number of stored words does not matter.",
        },
      },
      {
        title: { id: "Contoh trace", en: "Worked trace" },
        body: {
          id: "Program memasukkan `on` dan `of`. `toCharArray` memberi hurufnya satu per satu sebagai `char`. Untuk `on`, node o belum ada sehingga dibuat, lalu node n dibuat. Baris 16 menandai n sebagai akhir kata.\n\nUntuk `of`, node o sudah ada, jadi hanya node f yang dibuat. Sekarang node o punya dua anak.\n\nBaris 22 mengambil node o. Baris 23 mencetak 2, yaitu banyaknya anak. Baris 24 mencetak `false`, karena `o` sendiri tidak pernah dimasukkan sebagai kata.",
          en: "The program inserts `on` and `of`. `toCharArray` gives the letters one by one as `char` values. For `on`, node o is missing, so it is created, then node n is created. Line 16 marks n as the end of a word.\n\nFor `of`, node o already exists, so only node f is created. Now node o has two children.\n\nLine 22 gets node o. Line 23 prints 2, the number of children. Line 24 prints `false`, because `o` itself was never inserted as a word.",
        },
        code: `${node}

Node root = new Node();

void insert(String word) {
    Node current = root;
    for (char ch : word.toCharArray()) {
        if (!current.children.containsKey(ch)) {
            current.children.put(ch, new Node());
        }
        current = current.children.get(ch);
    }
    current.end = true;
}

void main() {
    insert("on");
    insert("of");
    Node o = root.children.get('o');
    IO.println(o.children.size());
    IO.println(o.end);
}`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: menganggap setiap prefix sebagai kata. Kedua: lupa memasang `end`. Ketiga: membuat node baru padahal anak sudah ada, sehingga seluruh cabang lama hilang.\n\nTrie cocok saat kamu sering bertanya tentang awalan, misalnya saran kata saat mengetik. Harganya adalah memori, karena setiap huruf di jalur baru menjadi satu node dengan map-nya sendiri. Kalau kamu hanya perlu tahu apakah sebuah kata ada, `HashSet` lebih sederhana.\n\nSaat menelusuri dengan tangan, gambar root sebagai titik, lalu tambahkan cabang satu huruf demi satu. Beri lingkaran pada node yang bertanda `end`. Gambar itu langsung menunjukkan kata mana yang tersimpan.",
          en: "First mistake: treating every prefix as a word. Second: forgetting to set `end`. Third: creating a new node when the child already exists, which loses the whole old branch.\n\nA trie fits when you often ask about beginnings, such as word suggestions while typing. The price is memory, because every letter on a new path becomes a node with its own map. If you only need to know whether a word exists, a `HashSet` is simpler.\n\nWhen you trace by hand, draw the root as a dot, then add branches one letter at a time. Circle the nodes marked `end`. The drawing shows at once which words are stored.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-trie-1-new-nodes",
      prompt: predict,
      explanation: {
        id: "Huruf yang jalurnya sudah ada tidak membuat node baru. \"be\" membuat 2 node, \"bat\" memakai ulang b lalu membuat 2, dan \"bad\" memakai ulang b dan a lalu membuat 1. Kesalahan umum adalah menghitung satu node per huruf.",
        en: "A letter whose path already exists creates no new node. \"be\" creates 2 nodes, \"bat\" reuses b and creates 2, and \"bad\" reuses b and a and creates 1. The common mistake is to count one node per letter.",
      },
      task: {
        type: "output",
        code: `${node}

Node root = new Node();

int insert(String word) {
    Node current = root;
    int created = 0;
    for (char ch : word.toCharArray()) {
        if (!current.children.containsKey(ch)) {
            current.children.put(ch, new Node());
            created++;
        }
        current = current.children.get(ch);
    }
    current.end = true;
    return created;
}

void main() {
    IO.println("be " + insert("be"));
    IO.println("bat " + insert("bat"));
    IO.println("bad " + insert("bad"));
}`,
      },
    },
    {
      ...base,
      id: "java-trie-1-node-count",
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
      id: "java-trie-1-insert-trace",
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
Node root = new Node();
int created = 0;
void insert(String word) {
    Node current = root;
    for (char ch : word.toCharArray()) {
        if (!current.children.containsKey(ch)) {
            current.children.put(ch, new Node());
            created++;
        }
        current = current.children.get(ch);
    }
    current.end = true;
}
void main() {
    insert("up");
    insert("upp");
    insert("us");
    IO.println(created);
}`,
        checkpoints: [
          { line: 12, visit: 3, variables: ["word", "ch", "created"] },
          { line: 12, visit: 4, variables: ["word", "ch", "created"] },
        ],
      },
    },
    {
      ...base,
      id: "java-trie-1-search-prefix",
      prompt: predict,
      explanation: {
        id: "walk hanya memeriksa apakah jalurnya ada. search juga meminta tanda end, jadi \"ca\" adalah prefix tetapi bukan kata. \"cap\" adalah kata walaupun jalurnya berlanjut ke \"cape\".",
        en: "walk only checks whether the path exists. search also requires the end mark, so \"ca\" is a prefix but not a word. \"cap\" is a word even though its path goes on to \"cape\".",
      },
      task: {
        type: "output",
        code: `${build}

Node walk(Node root, String text) {
    Node current = root;
    for (char ch : text.toCharArray()) {
        if (!current.children.containsKey(ch)) {
            return null;
        }
        current = current.children.get(ch);
    }
    return current;
}

boolean search(Node root, String word) {
    Node found = walk(root, word);
    return found != null && found.end;
}

void main() {
    Node root = build(List.of("cap", "cape"));
    IO.println((walk(root, "ca") != null) + " " + search(root, "ca"));
    IO.println(search(root, "cap") + " " + search(root, "capp"));
    IO.println(walk(root, "capx") != null);
}`,
      },
    },
    {
      ...base,
      id: "java-trie-1-visit-count",
      prompt: {
        id: "work(n) memasukkan kata \"z\", \"zz\", dan seterusnya sampai huruf z sebanyak n. Hitung hanya pemanggilan IO.println(), yaitu satu per huruf yang dilewati. Berapa jumlahnya untuk n = 12, apa rumusnya, dan bagaimana pertumbuhannya terhadap n?",
        en: "work(n) inserts the words \"z\", \"zz\" and so on up to n letters z. Count only the IO.println() calls, one per letter walked. How many are there for n = 12, what is the formula, and how does it grow with n?",
      },
      explanation: {
        id: "Kata ke-i punya i huruf, jadi totalnya 1 + 2 + ... + n = n(n + 1) / 2, yaitu 78 untuk n = 12. Node baru hanya n, tetapi setiap insert tetap berjalan dari root. Biaya insert mengikuti panjang kata, bukan jumlah node baru.",
        en: "Word number i has i letters, so the total is 1 + 2 + ... + n = n(n + 1) / 2, which is 78 for n = 12. Only n new nodes are created, but every insert still walks from the root. The cost of an insert follows the word length, not the number of new nodes.",
      },
      task: {
        type: "complexity",
        code: `${node}

void work(int n) {
    Node root = new Node();
    for (int i = 1; i <= n; i++) {
        Node current = root;
        for (char ch : "z".repeat(i).toCharArray()) {
            IO.println("walk " + ch);
            if (!current.children.containsKey(ch)) {
                current.children.put(ch, new Node());
            }
            current = current.children.get(ch);
        }
    }
}`,
        call: "work(n)",
        n: 12,
        formula: "n*(n+1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-trie-1-count-words",
      prompt: {
        id: "Setiap node trie punya children (map) dan end. Tulis countWords(root, prefix) yang mengembalikan banyaknya kata tersimpan yang diawali prefix. Kata yang sama dengan prefix ikut dihitung, dan kata yang dimasukkan dua kali dihitung sekali. Prefix kosong berarti semua kata. Jika prefix tidak ada, kembalikan 0. Jangan ubah trie. build hanya untuk tes.",
        en: "Every trie node has children (a map) and end. Write countWords(root, prefix), which returns how many stored words start with prefix. A word equal to the prefix counts, and a word inserted twice counts once. An empty prefix means all words. If the prefix does not exist, return 0. Do not change the trie. build is only for the tests.",
      },
      starter: `${build}

int countWords(Node root, String prefix) {
    return 0;
}`,
      solution: `${build}

int countWords(Node root, String prefix) {
    Node current = root;
    for (char ch : prefix.toCharArray()) {
        if (!current.children.containsKey(ch)) {
            return 0;
        }
        current = current.children.get(ch);
    }
    return count(current);
}

int count(Node start) {
    int total = start.end ? 1 : 0;
    for (Node child : start.children.values()) {
        total += count(child);
    }
    return total;
}`,
      explanation: {
        id: "Pertama, jalan mengikuti huruf prefix. Lalu hitung semua node bertanda end di subtree itu, termasuk node tempat kamu berhenti. Menghitung semua node atau daun saja salah, karena sebuah kata bisa berakhir di tengah jalur.",
        en: "First, walk along the letters of the prefix. Then count every node marked end in that subtree, including the node where you stopped. Counting all nodes or only leaves is wrong, because a word can end in the middle of a path.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'countWords(build(List.of("tea", "ten", "team", "dog")), "te")', expected: "3" },
          { call: 'countWords(build(List.of("tea", "dog")), "x")', expected: "0" },
          { call: 'countWords(build(List.of()), "")', expected: "0", hidden: true },
          { call: 'countWords(build(List.of("in", "inn", "in")), "in")', expected: "2", hidden: true },
          { call: 'countWords(build(List.of("i", "it", "t")), "")', expected: "3", hidden: true },
          { call: 'countWords(build(List.of("map")), "maps")', expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-trie-1-overwrite",
      prompt: {
        id: "insert di program ini tidak memeriksa apakah anak sudah ada. Tulis semua output program.",
        en: "insert in this program does not check whether a child already exists. Write everything the program prints.",
      },
      ...varying(
        [2, 2, 2],
        (int) => [int(0, 5), int(0, 4), int(0, 2)],
        ([p, o, r]) => {
          const [first, second] = [["bus", "bun"], ["tea", "ten"], ["fig", "fit"], ["job", "jog"], ["pot", "pod"], ["den", "dew"]][p];
          const other = ["cat", "ink", "owl", "yam", "rug"][o];
          const all = [first, other, second];
          const asked = [...all.slice(r), ...all.slice(0, r)].map((w) => `"${w}"`).join(", ");
          return {
            explanation: {
              id: `Saat "${second}" dimasukkan, node ${first[0]} di root diganti node baru yang kosong, sehingga seluruh cabang "${first}" hilang. Jadi hanya "${first}" yang false. "${other}" aman karena huruf pertamanya berbeda. Buat anak hanya jika belum ada.`,
              en: `When "${second}" is inserted, the ${first[0]} node under the root is replaced by a new empty node, so the whole "${first}" branch is lost. So only "${first}" is false. "${other}" is safe because its first letter differs. Create a child only when it is missing.`,
            },
            task: {
              type: "output",
              code: `${node}

Node root = new Node();

void insert(String word) {
    Node current = root;
    for (char ch : word.toCharArray()) {
        current.children.put(ch, new Node());
        current = current.children.get(ch);
    }
    current.end = true;
}

boolean has(String word) {
    Node current = root;
    for (char ch : word.toCharArray()) {
        if (!current.children.containsKey(ch)) {
            return false;
        }
        current = current.children.get(ch);
    }
    return current.end;
}

void main() {
    insert("${first}");
    insert("${other}");
    insert("${second}");
    for (String w : List.of(${asked})) {
        IO.println(w + " " + has(w));
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-trie-1-subtree",
      prompt: {
        id: "has menerima node awal mana pun, bukan hanya root. Tulis semua output program.",
        en: "has accepts any starting node, not only the root. Write everything the program prints.",
      },
      ...varying(
        [2, 2, 2, 0, 1],
        (int) => [int(0, 4), int(0, 3), int(0, 3), int(0, 1), int(0, 3)],
        ([s, i, j, whole, turn]) => {
          const stem = ["ha", "po", "ki", "de", "mu"][s];
          const letter = ["t", "n", "d", "g"][i];
          const tail = ["rm", "st", "lk", "bs"][j];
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
              code: `${build}

boolean has(Node start, String text) {
    Node current = start;
    for (char ch : text.toCharArray()) {
        if (!current.children.containsKey(ch)) {
            return false;
        }
        current = current.children.get(ch);
    }
    return current.end;
}

void main() {
    Node root = build(List.of(${words.map((w) => `"${w}"`).join(", ")}));
    Node sub = root.children.get('${stem[0]}').children.get('${stem[1]}');
${asked.map((q) => `    IO.println(has(sub, "${q}"));`).join("\n")}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-trie-1-word-count",
      prompt: {
        id: "Di trie ini setiap node menyimpan count, bukan end. Tulis semua output program.",
        en: "In this trie every node stores count instead of end. Write everything the program prints.",
      },
      ...varying(
        [2, 2, 1, 2],
        (int) => [int(0, 5), int(0, 3), int(1, 2), int(1, 2)],
        ([w, e, q, more]) => {
          const word = ["it", "as", "at", "he", "we", "no"][w];
          const long = word + ["p", "e", "m", "w"][e];
          const r = q + more;
          const inserts = [long, ...Array(r).fill(word), ...Array(q - 1).fill(long)];
          return {
            explanation: {
              id: `count hanya naik di node terakhir sebuah kata. Jadi "${word}" dihitung ${r} kali, bukan ${r + q}, walaupun "${long}" melewatinya. "${word[0]}" hanya dilewati, jadi 0, dan "${long}x" tidak punya jalur, jadi juga 0.`,
              en: `count only grows at the last node of a word. So "${word}" is counted ${r} times, not ${r + q}, although "${long}" passes through it. "${word[0]}" is only passed through, so it is 0, and "${long}x" has no path, so it is 0 too.`,
            },
            task: {
              type: "output",
              code: `class Node {
    Map<Character, Node> children = new HashMap<>();
    int count;
}

Node root = new Node();

int countOf(String word) {
    Node current = root;
    for (char ch : word.toCharArray()) {
        if (!current.children.containsKey(ch)) {
            return 0;
        }
        current = current.children.get(ch);
    }
    return current.count;
}

void main() {
    for (String word : List.of(${inserts.map((x) => `"${x}"`).join(", ")})) {
        Node current = root;
        for (char ch : word.toCharArray()) {
            if (!current.children.containsKey(ch)) {
                current.children.put(ch, new Node());
            }
            current = current.children.get(ch);
        }
        current.count++;
    }
    IO.println(countOf("${word}"));
    IO.println(countOf("${long}"));
    IO.println(countOf("${word[0]}"));
    IO.println(countOf("${long}x"));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-trie-1-common-prefix",
      prompt: {
        id: "Program ini mencari awalan bersama terpanjang dari semua kata. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program finds the longest beginning shared by all words. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 2, 2],
        (int) => [int(0, 5), int(0, 3), int(0, 2)],
        ([s, i, j]) => {
          const stem = ["pri", "cha", "glo", "fro", "spi", "sco"][s];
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

void main() {
    var words = List.of("${two}", "${stem}", "${one}");
    Node current = build(words);
    String prefix = "";
    for (char ch : words.get(0).toCharArray()) {
        if (current.children.size() != 1 || current.end) {
            break;
        }
        current = current.children.get(ch);
        prefix += ch;
    }
    IO.println(prefix);
}`,
              checkpoints: [
                { line: 30, visit: 1, variables: ["ch", "prefix"] },
                { line: 30, visit: 2, variables: ["ch", "prefix"] },
                { line: 32, visit: 1, variables: ["prefix"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-trie-1-unique-prefix",
      prompt: {
        id: "Setiap node menyimpan pass, yaitu banyaknya kata yang melewatinya. Program mencari awalan terpendek yang hanya dimiliki satu kata. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Every node stores pass, the number of words that go through it. The program finds the shortest beginning that only one word has. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 0, 2, 2, 0, 3],
        (int) => [int(0, 4), int(0, 1), int(0, 2), int(0, 3), int(0, 1), int(1, 3)],
        ([s, a, b, t, extra, others]) => {
          const first = ["g", "k", "s", "w", "n"][s];
          const vowel = ["e", "o"][a];
          const other = ["a", "u", "i"][b];
          const tails = ["d", "t", "b", "m"];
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
              code: `class Node {
    Map<Character, Node> children = new HashMap<>();
    int pass;
}

void main() {
    Node root = new Node();
    for (String word : List.of(${words.map((w) => `"${w}"`).join(", ")})) {
        Node current = root;
        for (char ch : word.toCharArray()) {
            if (!current.children.containsKey(ch)) {
                current.children.put(ch, new Node());
            }
            current = current.children.get(ch);
            current.pass++;
        }
    }
    Node current = root;
    String prefix = "";
    for (char ch : "${target}".toCharArray()) {
        current = current.children.get(ch);
        prefix += ch;
        int shared = current.pass;
        if (shared == 1) {
            break;
        }
    }
    IO.println(prefix);
}`,
              checkpoints: [
                { line: 23, visit: 1, variables: ["prefix", "shared"] },
                { line: 23, visit: 2, variables: ["prefix", "shared"] },
                { line: 23, visit: 3, variables: ["prefix", "shared"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-trie-1-remove",
      prompt: {
        id: "Menghapus kata dari trie: matikan tanda end di node terakhirnya, lalu dari bawah ke atas hapus node yang tidak punya anak dan tidak bertanda end. Trie berisi \"bus\", \"bush\", \"bell\", dan \"ant\". Setiap pertanyaan mulai dari trie lengkap itu. Berapa node yang dihapus?",
        en: "To remove a word from a trie: clear the end mark on its last node, then from the bottom up delete nodes that have no child and no end mark. The trie holds \"bus\", \"bush\", \"bell\" and \"ant\". Each question starts from that full trie. How many nodes are deleted?",
      },
      choices: [
        { prompt: { id: "Menghapus \"bus\"", en: "Removing \"bus\"" }, options: options("2", "3", "0") },
        { prompt: { id: "Menghapus \"bell\"", en: "Removing \"bell\"" }, options: options("4", "3", "1") },
      ],
      explanation: {
        id: "Node s pada \"bus\" masih punya anak h untuk \"bush\", jadi tidak ada node yang dihapus, hanya tanda end. Untuk \"bell\", tiga node e, l, l dihapus, tetapi b masih dipakai \"bus\" dan \"bush\".",
        en: "The s node of \"bus\" still has the child h for \"bush\", so no node is deleted, only the end mark. For \"bell\", the three nodes e, l, l are deleted, but b is still used by \"bus\" and \"bush\".",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "java-trie-1-cost",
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
          options: options("O(N * P)", "O(P)", "O(N)"),
        },
        {
          prompt: { id: "Untuk tugas mana HashSet sudah cukup?", en: "For which task is a HashSet enough?" },
          options: [
            { id: "Memeriksa apakah sebuah kode voucher lengkap pernah dipakai", en: "Checking whether a whole voucher code was used before" },
            { id: "Melengkapi nama perintah dari beberapa huruf pertamanya", en: "Completing a command name from its first few letters" },
            { id: "Mencari semua kata yang diawali \"pre\"", en: "Finding every word that begins with \"pre\"" },
          ],
        },
      ],
      explanation: {
        id: "Trie hanya berjalan satu node per huruf prefix, jadi jumlah kata N tidak berpengaruh. HashSet mencari teks yang sama persis dengan cepat, tetapi untuk prefix ia harus memeriksa kata satu per satu.",
        en: "A trie walks only one node per letter of the prefix, so the number of words N does not matter. A HashSet finds an exact text quickly, but for a prefix it has to check the words one by one.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-trie-1-longest-stored",
      prompt: {
        id: "Setiap node trie punya children (map) dan end. Tulis longestStored(root, text) yang mengembalikan kata tersimpan terpanjang yang menjadi awalan text. Jika tidak ada, kembalikan string kosong. text boleh kosong. Jangan ubah trie. build hanya untuk tes.",
        en: "Every trie node has children (a map) and end. Write longestStored(root, text), which returns the longest stored word that text starts with. If there is none, return an empty string. text may be empty. Do not change the trie. build is only for the tests.",
      },
      starter: `${build}

String longestStored(Node root, String text) {
    return "";
}`,
      solution: `${build}

String longestStored(Node root, String text) {
    Node current = root;
    String path = "";
    String best = "";
    for (char ch : text.toCharArray()) {
        if (!current.children.containsKey(ch)) {
            break;
        }
        current = current.children.get(ch);
        path += ch;
        if (current.end) {
            best = path;
        }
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
          { call: 'longestStored(build(List.of("be", "bear", "do")), "beard")', expected: '"bear"' },
          { call: 'longestStored(build(List.of("be", "bear")), "bean")', expected: '"be"' },
          { call: 'longestStored(build(List.of("cow")), "co")', expected: '""', hidden: true },
          { call: 'longestStored(build(List.of("o", "owl")), "own")', expected: '"o"', hidden: true },
          { call: 'longestStored(build(List.of("pen")), "")', expected: '""', hidden: true },
          { call: 'longestStored(build(List.of()), "key")', expected: '""', hidden: true },
          { call: 'longestStored(build(List.of("key")), "key")', expected: '"key"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-trie-1-fix-wildcard",
      prompt: {
        id: "matches(node, pattern) harus mengembalikan true jika ada kata tersimpan yang cocok dengan pattern. Huruf ? cocok dengan tepat satu huruf apa pun, dan panjangnya harus sama. Temukan dan perbaiki bug-nya.",
        en: "matches(node, pattern) should return true when some stored word fits pattern. The character ? fits exactly one letter of any kind, and the lengths must be equal. Find and fix the bug.",
      },
      starter: `${build}

boolean matches(Node node, String pattern) {
    if (pattern.isEmpty()) {
        return node.end;
    }
    char ch = pattern.charAt(0);
    if (ch == '?') {
        for (Node child : node.children.values()) {
            return matches(child, pattern.substring(1));
        }
        return false;
    }
    if (!node.children.containsKey(ch)) {
        return false;
    }
    return matches(node.children.get(ch), pattern.substring(1));
}`,
      solution: `${build}

boolean matches(Node node, String pattern) {
    if (pattern.isEmpty()) {
        return node.end;
    }
    char ch = pattern.charAt(0);
    if (ch == '?') {
        for (Node child : node.children.values()) {
            if (matches(child, pattern.substring(1))) {
                return true;
            }
        }
        return false;
    }
    if (!node.children.containsKey(ch)) {
        return false;
    }
    return matches(node.children.get(ch), pattern.substring(1));
}`,
      explanation: {
        id: "Kode awal langsung mengembalikan hasil anak pertama, sehingga anak lain tidak pernah dicoba. Berhenti hanya saat ada anak yang cocok. false baru boleh dikembalikan setelah semua anak gagal.",
        en: "The starting code returns the result of the first child right away, so the other children are never tried. Stop early only when a child fits. false may be returned only after every child has failed.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'matches(build(List.of("go", "my")), "?o")', expected: "true" },
          { call: 'matches(build(List.of("go", "my")), "?y")', expected: "true" },
          { call: 'matches(build(List.of("pig", "pan", "hen")), "p?n")', expected: "true", hidden: true },
          { call: 'matches(build(List.of("pig", "pan", "hen")), "?en")', expected: "true", hidden: true },
          { call: 'matches(build(List.of("pig", "pan")), "p??s")', expected: "false", hidden: true },
          { call: 'matches(build(List.of("pig")), "??")', expected: "false", hidden: true },
          { call: 'matches(build(List.of()), "?")', expected: "false", hidden: true },
        ],
      },
    },
  ],
};

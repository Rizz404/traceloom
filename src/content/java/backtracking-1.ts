import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "backtracking-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};

export const backtracking1: LevelContent = {
  lesson: {
    level: "backtracking-1",
    sections: [
      {
        title: { id: "Menyusuri labirin", en: "Walking a maze" },
        body: {
          id: "Di labirin, kamu memilih satu lorong dan mengikutinya. Saat mentok, kamu mundur ke persimpangan terakhir lalu mencoba lorong lain. Itulah backtracking.\n\nSetiap langkah punya tiga bagian. Choose: ambil satu pilihan. Explore: lanjutkan secara rekursif. Undo: batalkan pilihan itu.\n\nKeadaan yang sedang dibangun biasanya disimpan dalam `ArrayList` bernama `path`. `add` untuk memilih, `removeLast()` untuk membatalkan. `remove(path.size() - 1)` melakukan hal yang sama. Saat `path` sudah lengkap, itulah base case.\n\nMengapa harus undo? Semua cabang berbagi list yang sama. Tanpa undo, sisa pilihan dari cabang sebelumnya ikut terbawa ke cabang berikutnya. Dengan undo, setiap pilihan di satu level mulai dari keadaan yang persis sama, seperti saat kamu kembali ke persimpangan sebelum belok ke lorong lain.\n\nBentuk seluruh pencarian ini mirip pohon. Akarnya adalah keadaan kosong, setiap cabang adalah satu pilihan, dan setiap daun adalah hasil yang sudah lengkap.",
          en: "In a maze you pick one corridor and follow it. At a dead end you walk back to the last junction and try another corridor. That is backtracking.\n\nEach step has three parts. Choose: take one option. Explore: continue recursively. Undo: take that option back.\n\nThe thing being built is usually kept in an `ArrayList` called `path`. Use `add` to choose and `removeLast()` to undo. `remove(path.size() - 1)` does the same. When `path` is complete, you are at the base case.\n\nWhy undo? All branches share the same list. Without the undo, leftovers from an earlier branch travel into the next one. With it, every option on one level starts from exactly the same state, like standing at the junction again before you turn into another corridor.\n\nThe whole search is shaped like a tree. The root is the empty state, each branch is one choice and each leaf is a finished result.",
        },
      },
      {
        title: { id: "Jejak satu program", en: "Tracing one program" },
        body: {
          id: "Program di bawah membentuk semua teks dua huruf dari a dan b. Baris 2 adalah base case. Baris 7 memilih, baris 8 menjelajah, baris 9 membatalkan. `String.join(\"\", path)` menyambung isi list tanpa pemisah.\n\nJejaknya: pilih a, pilih a, cetak `aa`, batalkan a. Masih di level kedua, pilih b, cetak `ab`, batalkan b. Level kedua habis, jadi batalkan a di level pertama. Lalu pilih b dan ulangi, mencetak `ba` dan `bb`.\n\nPerhatikan bahwa recursion menyelesaikan satu cabang sampai habis sebelum pindah. Setiap `add` punya pasangan `removeLast()` di level yang sama.",
          en: "The program below builds every two-letter text from a and b. Line 2 is the base case. Line 7 chooses, line 8 explores and line 9 undoes. `String.join(\"\", path)` glues the list items with nothing in between.\n\nThe trace: choose a, choose a, print `aa`, undo a. Still on the second level, choose b, print `ab`, undo b. The second level is done, so undo the a on the first level. Then choose b and repeat, printing `ba` and `bb`.\n\nNotice that the recursion finishes a whole branch before it moves on. Every `add` has a matching `removeLast()` on the same level.",
        },
        code: `void go(List<String> path) {
    if (path.size() == 2) {
        IO.println(String.join("", path));
        return;
    }
    for (String ch : new String[]{"a", "b"}) {
        path.add(ch);
        go(path);
        path.removeLast();
    }
}

void main() {
    go(new ArrayList<>());
}`,
      },
      {
        title: { id: "Simpan salinan", en: "Store a copy" },
        body: {
          id: "`path` hanya satu list yang dipakai terus. Kalau kamu menulis `result.add(path)`, yang tersimpan adalah referensinya. Setelah semua undo, setiap isi `result` menunjuk list kosong yang sama.\n\nSimpan potretnya dengan `new ArrayList<>(path)`. `String` hasil `String.join` juga aman karena merupakan nilai baru.\n\nDi program bawah, baris terakhir mencetak `[[], [1]]`: isi pertama ikut menjadi kosong, sedangkan salinannya tetap.",
          en: "`path` is a single list that is reused. If you write `result.add(path)`, only its reference is stored. After all the undos, every such entry of `result` points to the same empty list.\n\nStore a snapshot with `new ArrayList<>(path)`. A `String` from `String.join` is safe too because it is a new value.\n\nIn the program below, the last line prints `[[], [1]]`: the first entry became empty along with `path`, while the copy stayed.",
        },
        code: `void main() {
    List<List<Integer>> result = new ArrayList<>();
    List<Integer> path = new ArrayList<>();
    path.add(1);
    result.add(path);
    result.add(new ArrayList<>(path));
    path.removeLast();
    IO.println(result);
}`,
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Tentukan kapan `path` dianggap lengkap. Tentukan pilihan apa saja yang ada di tiap level.\n\nPastikan setiap perubahan dibatalkan setelah pemanggilan rekursif, termasuk tanda seperti `HashSet` huruf yang sudah dipakai. Hati-hati pada `List<Integer>`: `remove(1)` membuang elemen di index 1, bukan angka 1.\n\nJika hasilnya aneh, cek dua hal dulu: ada undo yang hilang, atau kamu menyimpan `path` tanpa menyalinnya. Jumlah hasil bisa tumbuh sangat cepat, jadi coba dengan input kecil.",
          en: "Decide when `path` counts as complete. Decide which options each level has.\n\nMake sure every change is undone after the recursive call, including markers such as a `HashSet` of used letters. Take care with a `List<Integer>`: `remove(1)` removes the element at index 1, not the number 1.\n\nIf the result looks odd, check two things first: a missing undo, or storing `path` without copying it. The number of results can grow very fast, so try small inputs.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-backtracking-1-push-pop",
      prompt: predict,
      explanation: {
        id: "`add` menambah di ujung dan `removeLast()` mengambil dari ujung. Setelah m dibatalkan, `path` kembali berisi k saja sebelum n ditambahkan. Dua `removeLast()` terakhir mengosongkan `path`, jadi `size()` bernilai 0.",
        en: "`add` adds at the end and `removeLast()` removes from the end. After m is undone, `path` holds only k again before n is added. The last two `removeLast()` calls empty `path`, so `size()` is 0.",
      },
      task: {
        type: "output",
        code: `void main() {
    List<String> path = new ArrayList<>();
    path.add("k");
    path.add("m");
    IO.println(String.join("", path));
    path.removeLast();
    path.add("n");
    IO.println(String.join("", path));
    path.removeLast();
    path.removeLast();
    IO.println(path.size());
}`,
      },
    },
    {
      ...base,
      id: "java-backtracking-1-binary-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [0, 1].",
        en: "Fill in the variables right after the given line has run. Write lists like [0, 1].",
      },
      explanation: {
        id: "Recursion masuk sedalam mungkin sebelum mencoba pilihan berikutnya. Setiap `add` diikuti `removeLast()` di level yang sama, sehingga `path` kembali ke keadaan sebelum pilihan itu. Urutan isi `path` setelah `add`: [0], [0, 0], [0, 1], [1], dan seterusnya.",
        en: "The recursion goes as deep as it can before it tries the next option. Every `add` is followed by a `removeLast()` at the same level, so `path` returns to its state before that choice. After each `add`, `path` goes [0], [0, 0], [0, 1], [1] and so on.",
      },
      task: {
        type: "trace",
        code: `void go(List<Integer> path) {
    if (path.size() == 2) {
        return;
    }
    for (int d = 0; d < 2; d++) {
        path.add(d);
        go(path);
        path.removeLast();
    }
}

void main() {
    go(new ArrayList<>());
}`,
        checkpoints: [
          { line: 6, visit: 2, variables: ["path", "d"] },
          { line: 6, visit: 3, variables: ["path", "d"] },
          { line: 6, visit: 4, variables: ["path", "d"] },
        ],
      },
    },
    {
      ...base,
      id: "java-backtracking-1-no-undo",
      prompt: {
        id: "Baris undo sengaja dihapus. Apa output program ini?",
        en: "The undo line was removed on purpose. What does this program print?",
      },
      code: `void go(List<String> path, int depth) {
    if (depth == 1) {
        IO.println(String.join("", path));
        return;
    }
    for (String ch : new String[]{"m", "n"}) {
        path.add(ch);
        go(path, depth + 1);
    }
}

void main() {
    go(new ArrayList<>(), 0);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "m lalu n", en: "m then n" },
            { id: "m lalu mn", en: "m then mn" },
            { id: "mn lalu mn", en: "mn then mn" },
            { id: "m lalu m", en: "m then m" },
          ],
        },
      ],
      explanation: {
        id: "Tanpa undo, m tetap ada di `path` saat n dicoba. Jadi yang dicetak adalah m lalu mn. Langkah undo membuat setiap pilihan mulai dari keadaan yang sama.",
        en: "Without the undo, m is still in `path` when n is tried. So it prints m and then mn. The undo step makes every option start from the same state.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-backtracking-1-leaf-order",
      prompt: predict,
      explanation: {
        id: "Level pertama memilih huruf pertama, level kedua memilih huruf kedua. Semua pilihan kedua habis dulu sebelum huruf pertama diganti. Huruf yang sama tidak diambil dua kali karena dilewati dengan `continue`. Di akhir `path` kosong lagi, jadi outputnya 0.",
        en: "The first level picks the first letter and the second level picks the second. All second choices are used up before the first letter changes. A letter is never taken twice because `continue` skips it. At the end `path` is empty again, so the last output is 0.",
      },
      task: {
        type: "output",
        code: `void go(List<String> path) {
    if (path.size() == 2) {
        IO.println(String.join("", path));
        return;
    }
    for (String ch : new String[]{"r", "s", "t"}) {
        if (path.contains(ch)) {
            continue;
        }
        path.add(ch);
        go(path);
        path.removeLast();
    }
}

void main() {
    List<String> path = new ArrayList<>();
    go(path);
    IO.println(path.size());
}`,
      },
    },
    {
      ...base,
      id: "java-backtracking-1-shared-array",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void go(List<List<Integer>> result, List<Integer> path) {
    if (path.size() == 1) {
        result.add(path);
        return;
    }
    for (int d : new int[]{3, 4}) {
        path.add(d);
        go(result, path);
        path.removeLast();
    }
}

void main() {
    List<List<Integer>> result = new ArrayList<>();
    go(result, new ArrayList<>());
    IO.println(result);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "`[[3], [4]]`", en: "`[[3], [4]]`" },
            { id: "`[[4], [4]]`", en: "`[[4], [4]]`" },
            { id: "`[[], []]`", en: "`[[], []]`" },
            { id: "`[]`", en: "`[]`" },
          ],
        },
      ],
      explanation: {
        id: "`result.add(path)` menyimpan referensi ke list yang sama, bukan salinannya. List itu kosong lagi setelah semua undo, jadi kedua isi `result` terlihat kosong. Simpan salinan dengan `new ArrayList<>(path)`.",
        en: "`result.add(path)` stores a reference to the same list, not a copy. That list is empty again after all the undos, so both entries of `result` look empty. Store a copy with `new ArrayList<>(path)`.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-backtracking-1-words",
      prompt: {
        id: "`words(String letters, int k)` harus mengembalikan `List<String>` berisi semua string sepanjang `k` yang dibentuk dari karakter di `letters`. Karakter boleh dipakai berulang. Urutkan mengikuti urutan karakter di `letters`, dengan posisi paling kiri berubah paling lambat. Semua karakter di `letters` berbeda, `letters` boleh kosong, dan `k` ≥ 0. Untuk `k` = 0 hasilnya berisi satu string kosong. Kamu boleh menambah method bantu.",
        en: "`words(String letters, int k)` must return a `List<String>` with every string of length `k` made from the characters of `letters`. A character may be used more than once. Order them by the order of the characters in `letters`, with the leftmost position changing slowest. All characters in `letters` are different, `letters` may be empty, and `k` ≥ 0. For `k` = 0 the result holds one empty string. You may add helper methods.",
      },
      starter: `List<String> words(String letters, int k) {
    return new ArrayList<>();
}`,
      solution: `List<String> words(String letters, int k) {
    List<String> result = new ArrayList<>();
    go(letters, k, "", result);
    return result;
}

void go(String letters, int k, String text, List<String> result) {
    if (text.length() == k) {
        result.add(text);
        return;
    }
    for (char ch : letters.toCharArray()) {
        go(letters, k, text + ch, result);
    }
}`,
      explanation: {
        id: "Pilih satu karakter, lalu lanjutkan secara rekursif. Base case tercapai saat teksnya sepanjang `k`. `text + ch` membuat string baru, jadi tidak perlu undo. Jika `letters` kosong dan `k` > 0, loop tidak berjalan sehingga hasilnya kosong.",
        en: "Choose a character, then recurse. The base case is reached when the text has length `k`. `text + ch` makes a new string, so no undo is needed. If `letters` is empty and `k` > 0, the loop never runs, so the result is empty.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'words("ab", 2)', expected: 'List.of("aa", "ab", "ba", "bb")' },
          { call: 'words("xyz", 1)', expected: 'List.of("x", "y", "z")' },
          { call: 'words("ab", 0)', expected: 'List.of("")', hidden: true },
          { call: 'words("", 2)', expected: "List.of()", hidden: true },
          { call: 'words("q", 3)', expected: 'List.of("qqq")', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-backtracking-1-every-node",
      prompt: predict,
      ...varying(
        [3, 1],
        (int) => [int(1, 9), int(1, 8)],
        ([a, shift]) => {
          const b = ((a - 1 + shift) % 9) + 1;
          return {
            explanation: {
              id: `\`IO.println\` ada di awal \`go\`, sebelum base case. Jadi setiap keadaan dicetak, bukan hanya yang lengkap: <> dulu, lalu <${a}> beserta dua anaknya, lalu <${b}> beserta dua anaknya. Totalnya 1 + 2 + 4 = 7 baris.`,
              en: `\`IO.println\` is at the start of \`go\`, before the base case. So every state is printed, not only the complete ones: <> first, then <${a}> with its two children, then <${b}> with its two children. That is 1 + 2 + 4 = 7 lines.`,
            },
            task: {
              type: "output",
              code: `void go(List<String> path) {
    IO.println("<" + String.join("", path) + ">");
    if (path.size() == 2) {
        return;
    }
    for (String ch : new String[]{"${a}", "${b}"}) {
        path.add(ch);
        go(path);
        path.removeLast();
    }
}

void main() {
    go(new ArrayList<>());
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-backtracking-1-options-per-level",
      prompt: predict,
      ...varying(
        [3, 6, 9, 1, 6],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(1, 3), int(4, 6)],
        ([a, b, c, d, e]) => ({
          explanation: {
            id: `Setiap level punya pilihannya sendiri, sesuai \`path.size()\`. Level terakhir (${d} atau ${e}) berganti paling cepat. Level tengah hanya punya ${c}, jadi selalu sama. Level pertama baru berganti ke ${b} setelah semua hasil dengan ${a} selesai. Totalnya 2 × 1 × 2 = 4.`,
            en: `Every level has its own options, picked by \`path.size()\`. The last level (${d} or ${e}) changes fastest. The middle level only has ${c}, so it is always the same. The first level moves to ${b} only after all results with ${a} are done. That is 2 × 1 × 2 = 4.`,
          },
          task: {
            type: "output",
            code: `void go(String[][] options, List<String> path) {
    if (path.size() == options.length) {
        IO.println(String.join("", path));
        return;
    }
    for (String ch : options[path.size()]) {
        path.add(ch);
        go(options, path);
        path.removeLast();
    }
}

void main() {
    String[][] options = {{"${a}", "${b}"}, {"${c}"}, {"${d}", "${e}"}};
    go(options, new ArrayList<>());
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-backtracking-1-undo-total",
      prompt: predict,
      ...varying(
        [25, 1, 6],
        (int) => [int(10, 30), int(1, 4), int(5, 9)],
        ([start, a, b]) => ({
          explanation: {
            id: `Di sini yang dibangun adalah angka, jadi undo-nya adalah \`total -= x\`. Setiap daun mulai dari ${start} ditambah dua pilihan: ${start + 2 * a}, ${start + a + b}, ${start + b + a}, ${start + 2 * b}. Karena setiap tambah dibatalkan, baris terakhir output kembali ${start}.`,
            en: `Here the thing being built is a number, so the undo is \`total -= x\`. Every leaf is ${start} plus two choices: ${start + 2 * a}, ${start + a + b}, ${start + b + a}, ${start + 2 * b}. Since every addition is undone, the last output line is ${start} again.`,
          },
          task: {
            type: "output",
            code: `int total = ${start};

void go(int depth) {
    if (depth == 2) {
        IO.println(total);
        return;
    }
    for (int x : new int[]{${a}, ${b}}) {
        total += x;
        go(depth + 1);
        total -= x;
    }
}

void main() {
    go(0);
    IO.println(total);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-backtracking-1-trace-used",
      prompt: {
        id: "`used[i]` bernilai 1 kalau `items[i]` sedang ada di `path`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 0].",
        en: "`used[i]` is 1 while `items[i]` is in `path`. Fill in the variables right after the given line has run. Write lists like [1, 0].",
      },
      ...varying(
        [1, 6, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Setelah [${x}, ${y}, ${z}], dua level dibatalkan: ${z} lalu ${y}. Tanda \`used\` ikut kembali ke 0, sehingga ${z} bisa dipilih di posisi kedua dengan \`used\` = [1, 0, 1], lalu ${y} dipilih lagi di posisi ketiga.`,
            en: `After [${x}, ${y}, ${z}], two levels are undone: ${z} and then ${y}. The \`used\` marks go back to 0 too, so ${z} can take the second place with \`used\` = [1, 0, 1], and then ${y} is picked again for the third place.`,
          },
          task: {
            type: "trace",
            code: `void go(int[] items, int[] used, List<Integer> path) {
    if (path.size() == 3) {
        return;
    }
    for (int i = 0; i < 3; i++) {
        if (used[i] == 1) {
            continue;
        }
        used[i] = 1;
        path.add(items[i]);
        go(items, used, path);
        path.removeLast();
        used[i] = 0;
    }
}

void main() {
    int[] items = {${x}, ${y}, ${z}};
    go(items, new int[3], new ArrayList<>());
}`,
            checkpoints: [
              { line: 10, visit: 3, variables: ["path", "used"] },
              { line: 10, visit: 4, variables: ["path", "used"] },
              { line: 10, visit: 5, variables: ["path", "used"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-backtracking-1-trace-after-undo",
      prompt: {
        id: "Program ini menjelajahi semua jalan di kisi: 1 berarti ke kanan, 0 berarti ke bawah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya. Tulis list seperti [1, 0].",
        en: "This program explores all routes in a grid: 1 means right, 0 means down. Fill in the variables right after the given line has run, for the call that runs it. Write lists like [1, 0].",
      },
      explanation: {
        id: "Baris 8 adalah undo untuk langkah ke kanan. Saat pertama berjalan, `path` tinggal [1] di pemanggilan `right` = 1. Kedua, `path` kembali ke [1, 0]. Ketiga, seluruh cabang kanan dari titik awal selesai, jadi `path` kosong. `right` dan `down` tidak pernah diubah, tiap pemanggilan punya nilainya sendiri.",
        en: "Line 8 is the undo for a step to the right. The first time, `path` is back to [1] in the call with `right` = 1. The second time it is back to [1, 0]. The third time the whole right branch from the start is done, so `path` is empty. `right` and `down` are never changed, each call has its own.",
      },
      task: {
        type: "trace",
        code: `void walk(List<Integer> path, int right, int down) {
    if (right == 0 && down == 0) {
        return;
    }
    if (right > 0) {
        path.add(1);
        walk(path, right - 1, down);
        path.removeLast();
    }
    if (down > 0) {
        path.add(0);
        walk(path, right, down - 1);
        path.removeLast();
    }
}

void main() {
    walk(new ArrayList<>(), 2, 1);
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["path", "right", "down"] },
          { line: 8, visit: 2, variables: ["path", "right", "down"] },
          { line: 8, visit: 3, variables: ["path", "right", "down"] },
        ],
      },
    },
    {
      ...base,
      id: "java-backtracking-1-count-work",
      prompt: { id: "Jawab dua pertanyaan tentang program ini.", en: "Answer two questions about this program." },
      code: `void go(List<String> path) {
    if (path.size() == 3) {
        IO.println(String.join("", path));
        return;
    }
    for (String ch : new String[]{"a", "b", "c"}) {
        path.add(ch);
        go(path);
        path.removeLast();
    }
}

void main() {
    go(new ArrayList<>());
}`,
      choices: [
        {
          prompt: { id: "Berapa baris yang dicetak?", en: "How many lines are printed?" },
          options: [
            { id: "9", en: "9" },
            { id: "27", en: "27" },
            { id: "39", en: "39" },
            { id: "81", en: "81" },
          ],
        },
        {
          prompt: { id: "Berapa kali `path.add` dijalankan seluruhnya?", en: "How many times does `path.add` run in total?" },
          options: [
            { id: "81", en: "81" },
            { id: "27", en: "27" },
            { id: "9", en: "9" },
            { id: "39", en: "39" },
          ],
        },
      ],
      explanation: {
        id: "Setiap level punya 3 pilihan, jadi ada 3 × 3 × 3 = 27 hasil lengkap. `add` terjadi di setiap cabang, bukan hanya di ujung: 3 di level pertama, 9 di level kedua, dan 27 di level ketiga, jumlahnya 39.",
        en: "Every level has 3 options, so there are 3 × 3 × 3 = 27 complete results. An `add` happens on every branch, not only at the ends: 3 on the first level, 9 on the second and 27 on the third, 39 in total.",
      },
      task: { type: "choice", answers: [1, 3] },
    },
    {
      ...base,
      id: "java-backtracking-1-undo-after-loop",
      prompt: {
        id: "Baris undo dipindah ke bawah loop. Apa output program ini?",
        en: "The undo line was moved below the loop. What does this program print?",
      },
      code: `void go(List<String> path, int depth) {
    if (depth == 2) {
        IO.println(String.join("", path));
        return;
    }
    for (String ch : new String[]{"x", "y"}) {
        path.add(ch);
        go(path, depth + 1);
    }
    path.removeLast();
}

void main() {
    go(new ArrayList<>(), 0);
}`,
      choices: [
        {
          prompt: { id: "Output, baris demi baris", en: "Output, line by line" },
          options: [
            { id: "xx, xy, yx, yy", en: "xx, xy, yx, yy" },
            { id: "xx, xxy, yx, yxy", en: "xx, xxy, yx, yxy" },
            { id: "xx, xxy, xxyx, xxyxy", en: "xx, xxy, xxyx, xxyxy" },
            { id: "xx, xy, xyx, xyy", en: "xx, xy, xyx, xyy" },
          ],
        },
      ],
      explanation: {
        id: "Loop menambah dua huruf tetapi hanya satu yang dibuang setelahnya. Sisanya menumpuk di `path`: xx, lalu xxy. Setelah satu undo tersisa xx, lalu cabang y menambah di atasnya menjadi xxyx dan xxyxy. Setiap `add` butuh undo sendiri di dalam loop.",
        en: "The loop adds two letters but only one is removed afterwards. The rest piles up in `path`: xx, then xxy. After the single undo xx is left, and the y branch builds on top of it: xxyx and xxyxy. Every `add` needs its own undo inside the loop.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-backtracking-1-fix-arrange",
      prompt: {
        id: "`arrange(String letters, int k)` harus mengembalikan `List<String>` berisi semua string sepanjang `k` dari huruf di `letters`, tiap huruf paling banyak sekali per string, diurutkan mengikuti urutan huruf di `letters`. Kode ini salah. Perbaiki. Huruf di `letters` berbeda, paling banyak 6, dan `k` ≥ 0. Untuk `k` = 0 hasilnya berisi satu string kosong, dan kalau `k` lebih dari banyaknya huruf hasilnya kosong.",
        en: "`arrange(String letters, int k)` must return a `List<String>` with every string of length `k` made from the letters in `letters`, using each letter at most once per string, ordered by the order of the letters. This code is wrong. Fix it. The letters are all different, there are at most 6, and `k` ≥ 0. For `k` = 0 the result holds one empty string, and when `k` is more than the number of letters it is empty.",
      },
      starter: `List<String> arrange(String letters, int k) {
    List<String> result = new ArrayList<>();
    build(letters, k, "", new HashSet<>(), result);
    return result;
}

void build(String letters, int k, String text, Set<Character> used, List<String> result) {
    if (text.length() == k) {
        result.add(text);
        return;
    }
    for (char ch : letters.toCharArray()) {
        if (used.contains(ch)) {
            continue;
        }
        used.add(ch);
        build(letters, k, text + ch, used, result);
    }
}`,
      solution: `List<String> arrange(String letters, int k) {
    List<String> result = new ArrayList<>();
    build(letters, k, "", new HashSet<>(), result);
    return result;
}

void build(String letters, int k, String text, Set<Character> used, List<String> result) {
    if (text.length() == k) {
        result.add(text);
        return;
    }
    for (char ch : letters.toCharArray()) {
        if (used.contains(ch)) {
            continue;
        }
        used.add(ch);
        build(letters, k, text + ch, used, result);
        used.remove(ch);
    }
}`,
      explanation: {
        id: "`text + ch` membuat string baru, jadi teksnya tidak perlu undo. Tetapi `used` adalah satu set yang dipakai bersama. Huruf yang sudah ditandai tidak pernah dilepas, sehingga cabang berikutnya tidak bisa memakainya. Tambahkan `used.remove(ch)` setelah pemanggilan.",
        en: "`text + ch` makes a new string, so the text needs no undo. But `used` is one shared set. A marked letter is never released, so later branches cannot take it. Add `used.remove(ch)` after the call.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'arrange("abc", 2)', expected: 'List.of("ab", "ac", "ba", "bc", "ca", "cb")' },
          { call: 'arrange("xy", 2)', expected: 'List.of("xy", "yx")' },
          { call: 'arrange("ab", 0)', expected: 'List.of("")', hidden: true },
          { call: 'arrange("ab", 3)', expected: "List.of()", hidden: true },
          { call: 'arrange("qrs", 1)', expected: 'List.of("q", "r", "s")', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-backtracking-1-cuts",
      prompt: {
        id: "Potong `text` menjadi potongan sepanjang 1 atau 2 karakter, tanpa mengubah urutan. `cuts(String text)` harus mengembalikan `List<String>` berisi semua cara, tiap cara ditulis dengan `|` di antara potongan. Di setiap posisi coba potongan 1 karakter dulu, baru 2. `text` paling banyak 10 huruf. Untuk `text` kosong hasilnya berisi satu string kosong. Kamu boleh menambah method bantu.",
        en: "Cut `text` into pieces of 1 or 2 characters, keeping the order. `cuts(String text)` must return a `List<String>` with every way to do it, each written with `|` between the pieces. At every position try the piece of 1 character first, then 2. `text` has at most 10 letters. For an empty `text` the result holds one empty string. You may add helper methods.",
      },
      starter: `List<String> cuts(String text) {
    return new ArrayList<>();
}`,
      solution: `List<String> cuts(String text) {
    List<String> result = new ArrayList<>();
    cutFrom(text, 0, new ArrayList<>(), result);
    return result;
}

void cutFrom(String text, int start, List<String> path, List<String> result) {
    if (start == text.length()) {
        result.add(String.join("|", path));
        return;
    }
    for (int size = 1; size <= 2; size++) {
        if (start + size > text.length()) {
            continue;
        }
        path.add(text.substring(start, start + size));
        cutFrom(text, start + size, path, result);
        path.removeLast();
    }
}`,
      explanation: {
        id: "Pilihannya adalah panjang potongan berikutnya. Ambil potongan itu, lanjutkan dari posisi setelahnya, lalu buang. Lewati ukuran yang melewati akhir teks. Base case tercapai saat posisinya sama dengan panjang teks.",
        en: "The choice is the length of the next piece. Take that piece, continue from the position after it, then remove it. Skip a size that runs past the end. The base case is reached when the position equals the length of the text.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'cuts("abc")', expected: 'List.of("a|b|c", "a|bc", "ab|c")' },
          { call: 'cuts("no")', expected: 'List.of("n|o", "no")' },
          { call: 'cuts("")', expected: 'List.of("")', hidden: true },
          { call: 'cuts("z")', expected: 'List.of("z")', hidden: true },
          { call: 'cuts("wxyz")', expected: 'List.of("w|x|y|z", "w|x|yz", "w|xy|z", "wx|y|z", "wx|yz")', hidden: true },
        ],
      },
    },
  ],
};

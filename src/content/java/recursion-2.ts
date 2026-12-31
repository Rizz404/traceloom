import type { LevelContent } from "../types";

const base = { version: 1, level: "recursion-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};

export const recursion2: LevelContent = {
  lesson: {
    level: "recursion-2",
    sections: [
      {
        title: { id: "Lebih dari satu cabang", en: "More than one branch" },
        body: {
          id: "Bayangkan silsilah keluarga. Kamu punya dua orang tua, dan masing-masing juga punya dua orang tua. Untuk menghitung semuanya, kamu menelusuri satu sisi sampai habis, lalu sisi yang lain.\n\nBranching recursion memanggil dirinya lebih dari satu kali dalam satu pemanggilan. Pemanggilannya membentuk pohon. Program tidak menjalankan cabang secara bersamaan. Cabang pertama selesai seluruhnya, baru cabang kedua mulai.",
          en: "Think of a family tree. You have two parents, and each of them also has two parents. To count everyone, you follow one side to the end, and then the other side.\n\nBranching recursion calls itself more than once inside one call. The calls form a tree. The program does not run the branches at the same time. The first branch finishes completely, and only then does the second one start.",
        },
      },
      {
        title: { id: "Trace sebuah pohon", en: "Tracing a tree" },
        body: {
          id: "Program di bawah menyusun semua string biner sepanjang 2. Pemanggilan pertama punya `text` kosong. Ia memanggil cabang \"0\" dulu. Cabang itu memanggil \"00\" dan \"01\", yang keduanya base case. Setelah cabang \"0\" selesai, barulah cabang \"1\" berjalan.\n\nOutputnya `00`, `01`, `10`, `11`. Saat trace, gambar pohonnya dan telusuri dari kiri ke kanan. Setiap pemanggilan punya `text` sendiri, jadi cabang tidak saling mengganggu.",
          en: "The program below builds all binary strings of length 2. The first call has an empty `text`. It calls the \"0\" branch first. That branch calls \"00\" and \"01\", which are both base cases. Only after the \"0\" branch is done does the \"1\" branch run.\n\nThe output is `00`, `01`, `10`, `11`. When you trace, draw the tree and walk it from left to right. Each call has its own `text`, so the branches do not disturb each other.",
        },
        code: `void build(String text) {
    if (text.length() == 2) {
        IO.println(text);
        return;
    }
    build(text + "0");
    build(text + "1");
}

void main() {
    build("");
}`,
      },
      {
        title: { id: "Menggabungkan hasil", en: "Combining results" },
        body: {
          id: "Sering kali setiap cabang mengembalikan nilai, lalu pemanggil menggabungkannya, misalnya dengan menjumlahkan. `paths(right, down)` menghitung jalan di kisi yang hanya boleh bergerak ke kanan atau ke bawah.\n\nBase case: jika tidak ada lagi langkah ke salah satu arah, hanya ada 1 jalan. Selain itu, jumlahkan jalan setelah bergerak ke kanan dan setelah bergerak ke bawah. `paths(2, 2)` menghasilkan `6`.",
          en: "Often each branch returns a value, and the caller combines them, for example by adding. `paths(right, down)` counts routes in a grid where you may only move right or down.\n\nBase case: when no move is left in one direction, there is only 1 route. Otherwise, add the routes after moving right and after moving down. `paths(2, 2)` gives `6`.",
        },
        code: `int paths(int right, int down) {
    if (right == 0 || down == 0) {
        return 1;
    }
    return paths(right - 1, down) + paths(right, down - 1);
}

void main() {
    IO.println(paths(2, 2));
}`,
      },
      {
        title: { id: "Biaya pohon", en: "The cost of the tree" },
        body: {
          id: "Dua cabang dengan kedalaman n bisa menghasilkan sekitar 2 pangkat n pemanggilan. Itu eksponensial. Menambah n sebesar 1 bisa menggandakan pekerjaan.\n\nMemori call stack berbeda. Yang menumpuk hanya satu jalur dari akar ke ujung, jadi O(n), bukan sebanyak seluruh pemanggilan. Beberapa cabang juga bisa menghitung hal yang sama berulang kali. Menyimpan hasilnya akan kamu pelajari di topik lain.",
          en: "Two branches with depth n can produce about 2 to the power n calls. That is exponential. Raising n by 1 can double the work.\n\nCall stack memory is different. Only one path from the root to a leaf is stacked, so it is O(n), not the number of all calls. Some branches may also compute the same thing again and again. Saving those results is a later topic.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tentukan base case, pilihan di setiap cabang, dan cara menggabungkan hasil. Kesalahan umum adalah lupa salah satu base case, misalnya saat input menjadi negatif.\n\nSaat trace, beri setiap pemanggilan satu kotak di pohon dan tulis argumennya. Gambar anak kiri dulu sampai ke ujung, baru anak kanan. Jika method mengembalikan nilai, tulis nilai itu di samping kotak saat pemanggilannya selesai. Dengan begitu kamu tidak kehilangan hasil cabang yang sudah selesai.",
          en: "Decide the base case, the choices in each branch and how to combine results. A common mistake is missing one base case, such as when the input turns negative.\n\nWhen you trace, give every call one box in the tree and write its argument. Draw the left child first all the way down, then the right child. If the method returns a value, write it next to the box when that call ends. That way you do not lose the result of a finished branch.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-recursion-2-two-branches",
      prompt: predict,
      explanation: {
        id: "Cabang pertama, `show(n - 1)`, selesai seluruhnya sebelum `n` dicetak. Baru setelah itu cabang `show(n - 2)` berjalan. `show(3)` mencetak 1, 2, 3, 1, lalu 4 dicetak, lalu `show(2)` mencetak 1, 2.",
        en: "The first branch, `show(n - 1)`, finishes completely before `n` is printed. Only then does the `show(n - 2)` branch run. `show(3)` prints 1, 2, 3, 1, then 4 is printed, then `show(2)` prints 1, 2.",
      },
      task: {
        type: "output",
        code: `void show(int n) {
    if (n <= 0) {
        return;
    }
    show(n - 1);
    IO.println(n);
    show(n - 2);
}

void main() {
    show(4);
}`,
      },
    },
    {
      ...base,
      id: "java-recursion-2-count-calls",
      prompt: {
        id: "Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali, dengan n ≥ 0. Berapa jumlahnya untuk n = 5, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `IO.println()` calls when `work(n)` is called once, with n ≥ 0. How many are there for n = 5, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Setiap pemanggilan mencetak sekali. Tingkatnya berisi 1, 2, 4, sampai 2^n pemanggilan, jumlahnya 2^(n+1) - 1. Untuk n = 5 hasilnya 63, dan tumbuhnya eksponensial.",
        en: "Every call prints once. The levels hold 1, 2, 4, up to 2^n calls, which adds up to 2^(n+1) - 1. For n = 5 that is 63, and the growth is exponential.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    IO.println(n);
    if (n == 0) {
        return;
    }
    work(n - 1);
    work(n - 1);
}`,
        call: "work(n)",
        n: 5,
        formula: "2^(n+1)-1",
        growth: "exponential",
      },
    },
    {
      ...base,
      id: "java-recursion-2-stairs",
      prompt: {
        id: "Kamu menaiki `n` anak tangga. Setiap langkah naik 1 atau 3 anak tangga. Lengkapi `ways(int n)` secara rekursif agar mengembalikan banyaknya urutan langkah yang berbeda untuk sampai tepat di anak tangga `n`. `n` dari 0 sampai 20, dan `ways(0)` bernilai 1.",
        en: "You climb `n` stairs. Each step goes up 1 or 3 stairs. Complete `ways(int n)` with recursion so it returns the number of different step sequences that land exactly on stair `n`. `n` is from 0 to 20, and `ways(0)` is 1.",
      },
      starter: `int ways(int n) {
    return 0;
}`,
      solution: `int ways(int n) {
    if (n < 0) {
        return 0;
    }
    if (n == 0) {
        return 1;
    }
    return ways(n - 1) + ways(n - 3);
}`,
      explanation: {
        id: "Langkah terakhir adalah 1 atau 3, jadi jumlahkan kedua cabang. `n` negatif berarti melewati tangga, sehingga bernilai 0. `n` = 0 berarti satu cara yang berhasil.",
        en: "The last step is 1 or 3, so add the two branches. A negative `n` means you overshot, so it is worth 0. `n` = 0 is one successful way.",
      },
      task: {
        type: "code",
        tests: [
          { call: "ways(5)", expected: "4" },
          { call: "ways(3)", expected: "2" },
          { call: "ways(0)", expected: "1" },
          { call: "ways(2)", expected: "1", hidden: true },
          { call: "ways(12)", expected: "60", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-recursion-2-total-calls",
      prompt: {
        id: "Berapa kali `f` dipanggil seluruhnya saat `f(5)` dijalankan, termasuk pemanggilan pertama?",
        en: "How many times is `f` called in total when `f(5)` runs, counting the first call?",
      },
      code: `int f(int n) {
    if (n < 2) {
        return n;
    }
    return f(n - 1) + f(n - 2);
}

void main() {
    f(5);
}`,
      choices: [
        {
          prompt: { id: "Jumlah pemanggilan", en: "Number of calls" },
          options: [
            { id: "5", en: "5" },
            { id: "8", en: "8" },
            { id: "15", en: "15" },
            { id: "32", en: "32" },
          ],
        },
      ],
      explanation: {
        id: "`f(0)` dan `f(1)` masing-masing satu pemanggilan. `f(2)` butuh 1 + 1 + 1 = 3, `f(3)` butuh 1 + 3 + 1 = 5, `f(4)` butuh 1 + 5 + 3 = 9, dan `f(5)` butuh 1 + 9 + 5 = 15. Pemanggilan dengan argumen sama tetap dihitung lagi.",
        en: "`f(0)` and `f(1)` are one call each. `f(2)` takes 1 + 1 + 1 = 3, `f(3)` takes 1 + 3 + 1 = 5, `f(4)` takes 1 + 5 + 3 = 9, and `f(5)` takes 1 + 9 + 5 = 15. Calls with the same argument are counted again.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-recursion-2-trace-tree",
      prompt: {
        id: "Method ini menjumlahkan `value` di sebuah struktur bercabang. `record` adalah class singkat untuk menyimpan data: `node.value()` dan `node.kids()` membaca isinya. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
        en: "This method adds the `value` fields in a branching structure. A `record` is a short class for holding data: `node.value()` and `node.kids()` read its content. Fill in the variables right after the given line has run, for the call that runs it.",
      },
      explanation: {
        id: "Baris 8 pertama kali tercapai oleh node tanpa anak yang paling kiri, yaitu 5. Berikutnya node 3, yang menambahkan 5 milik anaknya menjadi 8. Lalu node 6 selesai, dan terakhir akar dengan 2 + 8 + 6 = 16.",
        en: "Line 8 is first reached by the leftmost node without children, the 5. Next comes node 3, which adds its child's 5 to get 8. Then node 6 finishes, and last the root with 2 + 8 + 6 = 16.",
      },
      task: {
        type: "trace",
        code: `record Node(int value, List<Node> kids) {}

int total(Node node) {
    int result = node.value();
    for (Node kid : node.kids()) {
        result += total(kid);
    }
    return result;
}

void main() {
    Node leaf = new Node(5, List.of());
    Node tree = new Node(2, List.of(new Node(3, List.of(leaf)), new Node(6, List.of())));
    IO.println(total(tree));
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["result"] },
          { line: 8, visit: 2, variables: ["result"] },
          { line: 8, visit: 3, variables: ["result"] },
          { line: 8, visit: 4, variables: ["result"] },
        ],
      },
    },
    {
      ...base,
      id: "java-recursion-2-signs",
      prompt: {
        id: "Beri setiap angka di `xs` tanda + atau -, lalu jumlahkan. Lengkapi `countSigns(int[] xs, int target)` agar mengembalikan banyaknya pilihan tanda yang hasilnya sama dengan `target`. Setiap posisi dihitung terpisah, walaupun angkanya sama atau 0. Array kosong berjumlah 0. `xs` berisi paling banyak 12 bilangan kecil. Kamu boleh menambah method bantu.",
        en: "Give every number in `xs` a + or a - sign, then add them up. Complete `countSigns(int[] xs, int target)` so it returns how many sign choices give exactly `target`. Each position counts on its own, even for equal numbers or 0. An empty array adds up to 0. `xs` holds at most 12 small whole numbers. You may add helper methods.",
      },
      starter: `int countSigns(int[] xs, int target) {
    return 0;
}`,
      solution: `int countSigns(int[] xs, int target) {
    return go(xs, target, 0, 0);
}

int go(int[] xs, int target, int i, int total) {
    if (i == xs.length) {
        return total == target ? 1 : 0;
    }
    return go(xs, target, i + 1, total + xs[i]) + go(xs, target, i + 1, total - xs[i]);
}`,
      explanation: {
        id: "Setiap angka membuat dua cabang: ditambah atau dikurangi. Di ujung cabang, hitung 1 jika jumlahnya sama dengan `target`. Jangan berhenti lebih awal saat jumlahnya sudah pas, karena sisa angka tetap harus diberi tanda.",
        en: "Each number makes two branches: add it or subtract it. At the end of a branch, count 1 when the sum equals `target`. Do not stop early when the sum already matches, because the remaining numbers still need a sign.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countSigns(new int[]{1, 1, 1}, 1)", expected: "3" },
          { call: "countSigns(new int[]{2, 3}, 0)", expected: "0" },
          { call: "countSigns(new int[]{}, 0)", expected: "1", hidden: true },
          { call: "countSigns(new int[]{}, 2)", expected: "0", hidden: true },
          { call: "countSigns(new int[]{0, 0}, 0)", expected: "4", hidden: true },
          { call: "countSigns(new int[]{5, -2}, -7)", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-recursion-2-uneven-steps",
      prompt: predict,
      ...varying(
        [3, 1],
        (int) => [int(1, 9), int(1, 8)],
        ([x, shift]) => {
          const y = ((x - 1 + shift) % 9) + 1;
          return {
            explanation: {
              id: `Cabang pertama memakai 1 jatah dan menambah ${x}, cabang kedua memakai 2 jatah dan menambah ${y}. Semua string yang diawali ${x} selesai dulu, baru yang diawali ${y}. Saat \`left\` = 1, cabang kedua menjadi -1 dan berhenti tanpa mencetak.`,
              en: `The first branch uses 1 unit and adds ${x}, the second uses 2 units and adds ${y}. All strings that start with ${x} finish first, then those that start with ${y}. When \`left\` = 1, the second branch gets -1 and stops without printing.`,
            },
            task: {
              type: "output",
              code: `void fill(String text, int left) {
    if (left < 0) {
        return;
    }
    if (left == 0) {
        IO.println(text);
        return;
    }
    fill(text + "${x}", left - 1);
    fill(text + "${y}", left - 2);
}

void main() {
    fill("", 4);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-recursion-2-combine-halves",
      prompt: predict,
      ...varying(
        [5, 8, 3, 1],
        (int) => [int(4, 9), int(4, 9), int(1, 3), int(1, 3)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Setiap bagian dibelah dua, dan jumlahnya baru dicetak setelah kedua cabang selesai. Separuh kiri selesai seluruhnya: ${a}, ${b}, lalu ${a + b}. Baru separuh kanan: ${c}, ${d}, ${c + d}. Terakhir ${a + b + c + d}.`,
            en: `Each part is split in two, and its sum is printed only after both branches finish. The left half finishes completely: ${a}, ${b}, then ${a + b}. Only then the right half: ${c}, ${d}, ${c + d}. Last comes ${a + b + c + d}.`,
          },
          task: {
            type: "output",
            code: `int total(int[] xs, int lo, int hi) {
    if (lo == hi) {
        IO.println(xs[lo]);
        return xs[lo];
    }
    int mid = (lo + hi) / 2;
    int sum = total(xs, lo, mid) + total(xs, mid + 1, hi);
    IO.println(sum);
    return sum;
}

void main() {
    total(new int[]{${a}, ${b}, ${c}, ${d}}, 0, 3);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-recursion-2-stop-early",
      prompt: predict,
      ...varying(
        [2, 4, 1],
        (int) => [int(1, 5), int(1, 5), int(1, 3)],
        ([a, c, extra]) => {
          const b = c + extra;
          return {
            explanation: {
              id: `Cabang pertama mengambil angka, cabang kedua melewatinya. Operator \`||\` hanya menjalankan cabang kedua kalau cabang pertama memberi \`false\`. Begitu total ${a + c} ditemukan, \`true\` naik terus dan cabang yang belum dicoba tidak pernah dipanggil.`,
              en: `The first branch takes the number, the second skips it. The \`||\` operator runs the second branch only when the first gives \`false\`. Once the total ${a + c} is found, \`true\` travels up and the branches not tried yet are never called.`,
            },
            task: {
              type: "output",
              code: `boolean find(int[] xs, int i, int sum) {
    IO.println(sum);
    if (sum == ${a + c}) {
        return true;
    }
    if (i == xs.length) {
        return false;
    }
    return find(xs, i + 1, sum + xs[i]) || find(xs, i + 1, sum);
}

void main() {
    int[] xs = {${a}, ${b}, ${c}};
    IO.println(find(xs, 0, 0));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-recursion-2-trace-best-child",
      prompt: {
        id: "Array ini dibaca sebagai pohon: anak dari posisi `i` ada di `2*i+1` dan `2*i+2`. Method mencari jumlah terbesar dari atas sampai ujung. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
        en: "This array is read as a tree: the children of position `i` are at `2*i+1` and `2*i+2`. The method finds the largest sum from the top to an end. Fill in the variables right after the given line has run, for the call that runs it.",
      },
      ...varying(
        [4, 7, 3, 4, 5, 16, 2],
        (int) => {
          const d = int(1, 4);
          return [int(1, 9), int(7, 9), int(1, 3), d, d + int(1, 2), int(16, 19), int(1, 5)];
        },
        ([a, b, c, d, e, f, g]) => ({
          explanation: {
            id: `Posisi 1 selesai dulu: ${b} + ${e} = ${b + e}. Lalu posisi 2: ${c} + ${f} = ${c + f}. Akar memilih yang lebih besar, ${c + f}. Memilih anak ${b} hanya karena lebih besar dari ${c} akan salah, karena isi di bawahnya belum dihitung.`,
            en: `Position 1 finishes first: ${b} + ${e} = ${b + e}. Then position 2: ${c} + ${f} = ${c + f}. The root picks the larger one, ${c + f}. Picking the child ${b} only because it is larger than ${c} is wrong, since what lies below is not counted yet.`,
          },
          task: {
            type: "trace",
            code: `int best(int[] xs, int i) {
    if (2 * i + 1 >= xs.length) {
        return xs[i];
    }
    int left = best(xs, 2 * i + 1);
    int right = best(xs, 2 * i + 2);
    int total = xs[i] + Math.max(left, right);
    return total;
}

void main() {
    int[] xs = {${a}, ${b}, ${c}, ${d}, ${e}, ${f}, ${g}};
    IO.println(best(xs, 0));
}`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["i", "left", "right", "total"] },
              { line: 7, visit: 2, variables: ["i", "left", "right", "total"] },
              { line: 7, visit: 3, variables: ["i", "left", "right", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-recursion-2-trace-cheapest",
      prompt: {
        id: "`cost(n)` mencari biaya termurah untuk mengubah `n` menjadi 1: kurangi 1, atau bagi 2 kalau `n` genap. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
        en: "`cost(n)` finds the cheapest price to turn `n` into 1: subtract 1, or halve when `n` is even. Fill in the variables right after the given line has run, for the call that runs it.",
      },
      ...varying(
        [6, 2],
        (int) => {
          const p = int(3, 9);
          return [p, int(1, p - 1)];
        },
        ([p, more]) => {
          const q = p + more;
          return {
            explanation: {
              id: `Di \`n\` = 2, mengurangi (${p}) lebih murah daripada membagi (${q}). Di \`n\` = 4, membagi menang: ${q} + ${p} = ${q + p}, lebih kecil dari ${p} + ${2 * p} = ${3 * p}. \`cost(2)\` dipanggil dua kali, satu kali dari tiap cabang.`,
              en: `At \`n\` = 2, subtracting (${p}) is cheaper than halving (${q}). At \`n\` = 4, halving wins: ${q} + ${p} = ${q + p}, which is less than ${p} + ${2 * p} = ${3 * p}. \`cost(2)\` is called twice, once from each branch.`,
            },
            task: {
              type: "trace",
              code: `int cost(int n) {
    if (n == 1) {
        return 0;
    }
    int best = ${p} + cost(n - 1);
    if (n % 2 == 0) {
        best = Math.min(best, ${q} + cost(n / 2));
    }
    return best;
}

void main() {
    IO.println(cost(4));
}`,
              checkpoints: [
                { line: 9, visit: 1, variables: ["n", "best"] },
                { line: 9, visit: 2, variables: ["n", "best"] },
                { line: 9, visit: 3, variables: ["n", "best"] },
                { line: 9, visit: 4, variables: ["n", "best"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-recursion-2-time-and-stack",
      prompt: {
        id: "Misalkan `g(10)` butuh kira-kira 1 detik, dan waktunya sebanding dengan banyaknya pemanggilan. Jawab dua pertanyaan.",
        en: "Say `g(10)` takes about 1 second, and the time is proportional to the number of calls. Answer two questions.",
      },
      code: `int g(int n) {
    if (n == 0) {
        return 1;
    }
    return g(n - 1) + g(n - 1);
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Kira-kira berapa lama `g(13)`?", en: "About how long does `g(13)` take?" },
          options: [
            { id: "1,3 detik", en: "1.3 seconds" },
            { id: "3 detik", en: "3 seconds" },
            { id: "8 detik", en: "8 seconds" },
            { id: "1000 detik", en: "1000 seconds" },
          ],
        },
        {
          prompt: { id: "Paling banyak berapa frame `g` ada di call stack saat `g(10)`?", en: "At most how many `g` frames are on the call stack during `g(10)`?" },
          options: [
            { id: "10", en: "10" },
            { id: "11", en: "11" },
            { id: "1023", en: "1023" },
            { id: "2047", en: "2047" },
          ],
        },
      ],
      explanation: {
        id: "Setiap kenaikan 1 pada `n` menggandakan pemanggilan, jadi naik 3 berarti sekitar 2 × 2 × 2 = 8 kali lebih lama. Call stack hanya memuat satu jalur, `g(10)` sampai `g(0)`, yaitu 11 frame. Semua 2047 pemanggilan tidak pernah menumpuk sekaligus.",
        en: "Each step of 1 in `n` doubles the calls, so 3 more means about 2 × 2 × 2 = 8 times longer. The call stack holds only one path, `g(10)` down to `g(0)`, which is 11 frames. The 2047 calls are never stacked all at once.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "java-recursion-2-missing-base",
      prompt: { id: "Jawab dua pertanyaan tentang method ini.", en: "Answer two questions about this method." },
      code: `int count(int n) {
    if (n == 0) {
        return 1;
    }
    return count(n - 1) + count(n - 2);
}

void main() {
    IO.println(count(3));
}`,
      choices: [
        {
          prompt: { id: "Apa yang terjadi saat program dijalankan?", en: "What happens when the program runs?" },
          options: [
            { id: "Mencetak 3", en: "Prints 3" },
            { id: "Mencetak 5", en: "Prints 5" },
            { id: "Error `StackOverflowError`", en: "Fails with `StackOverflowError`" },
            { id: "Mencetak 0", en: "Prints 0" },
          ],
        },
        {
          prompt: { id: "Satu perubahan mana yang membuat program mencetak 3?", en: "Which single change makes the program print 3?" },
          options: [
            { id: "Tambah: jika `n == 1`, kembalikan 0", en: "Add: if `n == 1`, return 0" },
            { id: "Tambah di baris pertama method: jika `n < 0`, kembalikan 1", en: "Add as the first line of the method: if `n < 0`, return 1" },
            { id: "Ubah hasil base case `n == 0` menjadi 0", en: "Change the result of the base case `n == 0` to 0" },
            { id: "Tambah di baris pertama method: jika `n < 0`, kembalikan 0", en: "Add as the first line of the method: if `n < 0`, return 0" },
          ],
        },
      ],
      explanation: {
        id: "`count(1)` memanggil `count(-1)`, yang turun terus karena cabang kedua melompati 0. Dengan `n < 0` bernilai 0, `count(1)` = 1, `count(2)` = 2, dan `count(3)` = 3. Kalau `n < 0` bernilai 1 hasilnya 5, dan kalau `n == 1` bernilai 0 hasilnya 1.",
        en: "`count(1)` calls `count(-1)`, which keeps going down because the second branch jumps over 0. With `n < 0` worth 0, `count(1)` = 1, `count(2)` = 2 and `count(3)` = 3. With `n < 0` worth 1 the result is 5, and with `n == 1` worth 0 it is 1.",
      },
      task: { type: "choice", answers: [2, 3] },
    },
    {
      ...base,
      id: "java-recursion-2-no-neighbors",
      prompt: {
        id: "Setiap angka di `xs` adalah isi satu kotak. Kamu tidak boleh mengambil dua kotak yang bersebelahan. Lengkapi `bestSum(int[] xs)` secara rekursif agar mengembalikan jumlah terbesar yang bisa diambil. Tidak mengambil apa pun berjumlah 0. `xs` berisi paling banyak 12 bilangan bulat dari 0 sampai 1000. Kamu boleh menambah method bantu.",
        en: "Each number in `xs` is the content of one box. You may not take two boxes that are next to each other. Complete `bestSum(int[] xs)` with recursion so it returns the largest total you can take. Taking nothing gives 0. `xs` holds at most 12 whole numbers from 0 to 1000. You may add helper methods.",
      },
      starter: `int bestSum(int[] xs) {
    return 0;
}`,
      solution: `int bestSum(int[] xs) {
    return bestFrom(xs, 0);
}

int bestFrom(int[] xs, int i) {
    if (i >= xs.length) {
        return 0;
    }
    return Math.max(bestFrom(xs, i + 1), xs[i] + bestFrom(xs, i + 2));
}`,
      explanation: {
        id: "Di setiap posisi ada dua cabang: lewati, atau ambil lalu lompat dua posisi. Ambil yang lebih besar. Menjumlahkan posisi selang-seling saja tidak cukup, karena kadang harus melewati dua kotak berturut-turut.",
        en: "Each position has two branches: skip it, or take it and jump two positions. Keep the larger one. Adding every other position is not enough, because sometimes you have to skip two boxes in a row.",
      },
      task: {
        type: "code",
        tests: [
          { call: "bestSum(new int[]{2, 7, 9, 3, 1})", expected: "12" },
          { call: "bestSum(new int[]{5, 1, 1, 5})", expected: "10" },
          { call: "bestSum(new int[]{})", expected: "0", hidden: true },
          { call: "bestSum(new int[]{4})", expected: "4", hidden: true },
          { call: "bestSum(new int[]{2, 9, 2})", expected: "9", hidden: true },
          { call: "bestSum(new int[]{3, 4, 3})", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-recursion-2-fix-closed-point",
      prompt: {
        id: "`paths(right, down, closedRight, closedDown)` menghitung jalan di kisi yang hanya bergerak ke kanan atau bawah. `right` dan `down` adalah langkah yang masih harus ditempuh. Titik dengan sisa persis `closedRight` dan `closedDown` tidak boleh dilewati, termasuk titik awal dan tujuan. Kode ini salah. Perbaiki. Semua argumen dari 0 sampai 8.",
        en: "`paths(right, down, closedRight, closedDown)` counts routes in a grid where you only move right or down. `right` and `down` are the steps still to go. The point with exactly `closedRight` and `closedDown` left may not be passed, and that includes the start and the goal. This code is wrong. Fix it. All arguments are from 0 to 8.",
      },
      starter: `int paths(int right, int down, int closedRight, int closedDown) {
    if (right == closedRight && down == closedDown) {
        return 0;
    }
    if (right == 0 || down == 0) {
        return 1;
    }
    return paths(right - 1, down, closedRight, closedDown) + paths(right, down - 1, closedRight, closedDown);
}`,
      solution: `int paths(int right, int down, int closedRight, int closedDown) {
    if (right == closedRight && down == closedDown) {
        return 0;
    }
    if (right == 0 && down == 0) {
        return 1;
    }
    int total = 0;
    if (right > 0) {
        total += paths(right - 1, down, closedRight, closedDown);
    }
    if (down > 0) {
        total += paths(right, down - 1, closedRight, closedDown);
    }
    return total;
}`,
      explanation: {
        id: "Base case lama berhenti di tepi dan langsung menghitung 1, padahal titik tertutup bisa ada di sisa jalan lurus itu. Berhentilah hanya di tujuan, dan panggil cabang hanya untuk arah yang masih punya langkah.",
        en: "The old base case stops at the edge and counts 1 right away, but the closed point may lie on the straight line that is left. Stop only at the goal, and call a branch only for a direction that still has steps.",
      },
      task: {
        type: "code",
        tests: [
          { call: "paths(2, 2, 1, 1)", expected: "2" },
          { call: "paths(2, 2, 0, 1)", expected: "3" },
          { call: "paths(2, 3, 8, 8)", expected: "10" },
          { call: "paths(3, 0, 1, 0)", expected: "0", hidden: true },
          { call: "paths(1, 1, 0, 0)", expected: "0", hidden: true },
          { call: "paths(0, 0, 0, 0)", expected: "0", hidden: true },
        ],
      },
    },
  ],
};

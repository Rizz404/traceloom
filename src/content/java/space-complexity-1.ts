import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "space-complexity-1" };
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};
const jagged = {
  id: "new int[n][] membuat n tempat untuk baris. Setiap baris baru dibuat kemudian dan boleh punya panjang sendiri.",
  en: "new int[n][] makes n places for rows. Each row is created later and may have its own length.",
};
const slots = {
  id: "Setiap IO.println() menandai satu angka yang dimasukkan ke array dan tetap disimpan. Hitung pemanggilan IO.println() saat work(n) dipanggil sekali.",
  en: "Every IO.println() marks one number that is put into an array and kept. Count the IO.println() calls when work(n) is called once.",
};
const extra = {
  id: "Memori tambahan adalah memori yang dibuat method selain input. Output yang dibuat method ikut dihitung.",
  en: "Extra memory is the memory the method creates besides its input. Output that the method creates counts too.",
};
const growth = [
  { id: "Konstan", en: "Constant" },
  { id: "Linear (sebanding dengan n)", en: "Linear (in proportion to n)" },
  { id: "Kuadratik (sebanding dengan n²)", en: "Quadratic (in proportion to n²)" },
];

export const spaceComplexity1: LevelContent = {
  lesson: {
    level: "space-complexity-1",
    sections: [
      {
        title: { id: "Memori juga punya biaya", en: "Memory has a cost too" },
        body: {
          id: "Bayangkan kamu memasak. Bahan yang dibawakan tamu adalah input. Meja kerja, mangkuk, dan wadah yang kamu ambil sendiri adalah memori tambahan. Kita ingin tahu berapa banyak wadah yang dibutuhkan saat bahannya semakin banyak.\n\nSpace complexity membahas bagaimana pemakaian memori tumbuh saat ukuran input `n` membesar. Di level ini kita menghitung memori tambahan, yaitu yang dibuat program selain input. Output yang dibuat method juga kita hitung.\n\nKita tidak menghitung byte. Kita menghitung slot: satu variabel angka adalah satu slot, dan setiap elemen array atau list adalah satu slot.",
          en: "Imagine you are cooking. The ingredients your guests bring are the input. The table, bowls and containers you take out yourself are the extra memory. We want to know how many containers you need when there are more ingredients.\n\nSpace complexity is about how memory use grows as the input size `n` gets bigger. At this level we count extra memory, which is what the program creates besides the input. Output that a method creates counts too.\n\nWe do not count bytes. We count slots: one number variable is one slot, and every element of an array or list is one slot.",
        },
      },
      {
        title: { id: "Konstan dan linear", en: "Constant and linear" },
        body: {
          id: "Di program ini `total` di baris 3 dan `i` di baris 4 tetap dua variabel, berapa pun `n`. Nilainya berubah, tetapi jumlah slotnya tidak. Itu memori konstan.\n\n`ArrayList` `squares` berbeda. Ia adalah list yang bisa bertambah panjang. Baris 10 menambahkan satu elemen di setiap putaran dengan `add`, yang menaruh nilai di akhir list. Untuk `n` = 4, isinya menjadi `[1, 4, 9, 16]`. Untuk `n` = 1000, isinya 1000 elemen. Memorinya linear.\n\nKalau kamu hanya butuh totalnya, list itu tidak perlu dibuat. Jumlahkan saja langsung di `total`, dan memorinya kembali konstan.",
          en: "In this program `total` on line 3 and `i` on line 4 stay two variables, whatever `n` is. Their values change, but the number of slots does not. That is constant memory.\n\nThe `ArrayList` `squares` is different. It is a list that can grow. Line 10 adds one element on every turn with `add`, which puts a value at the end of the list. For `n` = 4 it becomes `[1, 4, 9, 16]`. For `n` = 1000 it holds 1000 elements. Its memory is linear.\n\nIf you only need the total, you do not need that list. Add straight into `total`, and the memory is constant again.",
        },
        code: `void main() {
    int n = 4;
    int total = 0;
    for (int i = 1; i <= n; i++) {
        total += i * i;
    }
    IO.println(total);
    var squares = new ArrayList<Integer>();
    for (int i = 1; i <= n; i++) {
        squares.add(i * i);
    }
    IO.println(squares);
}`,
      },
      {
        title: { id: "Grid tumbuh kuadratik", en: "A grid grows quadratically" },
        body: {
          id: "Array bisa berisi array lain. `new int[n][n]` membuat `n` baris, dan setiap baris berisi `n` angka yang awalnya 0. Untuk `n` = 3 ada 9 angka. Untuk `n` = 100 ada 10000 angka. Memorinya sebanding dengan `n²`. `Arrays.deepToString` mengubah array bersarang menjadi teks yang bisa dibaca.\n\nIni terjadi karena semua baris tetap disimpan di `grid`. Kalau setiap baris dibuat sendiri lalu dibuang setelah dipakai, hanya satu baris yang dibutuhkan pada satu waktu, dan memorinya linear.",
          en: "An array can hold other arrays. `new int[n][n]` makes `n` rows, and every row holds `n` numbers that start at 0. For `n` = 3 there are 9 numbers. For `n` = 100 there are 10000 numbers. The memory is in proportion to `n²`. `Arrays.deepToString` turns a nested array into readable text.\n\nThis happens because every row stays stored in `grid`. If each row were made on its own and thrown away after use, only one row would be needed at a time, and the memory would be linear.",
        },
        code: `void main() {
    int n = 3;
    int[][] grid = new int[n][n];
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            grid[r][c] = r + c;
        }
    }
    IO.println(Arrays.deepToString(grid));
}`,
      },
      {
        title: { id: "Puncak, bukan total", en: "Peak, not total" },
        body: {
          id: "Yang penting adalah memori terbanyak yang dibutuhkan pada saat yang sama. Ini disebut memori puncak. Total semua yang pernah dibuat bukan ukurannya.\n\nMisalnya sebuah loop berjalan `n` kali, dan setiap putaran membuat array berisi 5 angka yang tidak disimpan lagi setelah putaran selesai. Secara total dibuat `5n` slot, tetapi yang dibutuhkan bersamaan tidak bertambah saat `n` membesar. Array lama boleh dibersihkan oleh Java. Memori puncaknya konstan.\n\nSama seperti piring: satu piring yang dicuci lalu dipakai lagi cukup untuk banyak porsi.",
          en: "What matters is the most memory needed at the same moment. This is called peak memory. The total of everything ever created is not the measure.\n\nSay a loop runs `n` times, and every turn makes an array of 5 numbers that is no longer kept after the turn ends. In total `5n` slots are created, but the number needed at the same time does not grow with `n`. Java is free to clean up the old arrays. The peak memory is constant.\n\nIt is like plates: one plate that you wash and use again is enough for many servings.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Pertama, tentukan apa inputnya dan apa `n`. Kedua, cari semua yang dibuat program, termasuk salinan seperti `Arrays.copyOf(xs, xs.length)`. Ketiga, tanyakan apakah jumlah slotnya bergantung pada `n`. Keempat, cek apakah semuanya hidup bersamaan.\n\nKesalahan yang sering terjadi: menganggap satu nama array berarti satu slot, ikut menghitung input sebagai memori tambahan, dan menyamakan memori dengan waktu. Loop yang panjang bisa saja hanya memakai memori konstan.",
          en: "First, decide what the input is and what `n` is. Second, find everything the program creates, including copies such as `Arrays.copyOf(xs, xs.length)`. Third, ask whether the number of slots depends on `n`. Fourth, check whether all of it is alive at the same time.\n\nCommon mistakes: thinking that one array name means one slot, counting the input as extra memory, and treating memory like time. A long loop can still use only constant memory.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-space-complexity-1-total",
      prompt: { id: `n adalah panjang xs. ${extra.id}`, en: `n is the length of xs. ${extra.en}` },
      code: `int total(int[] xs) {
    int result = 0;
    for (int x : xs) {
        result += x;
    }
    return result;
}

void main() {}`,
      choices: [{ prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" }, options: growth }],
      explanation: {
        id: "Method ini hanya membuat result dan x, berapa pun panjang xs. Jadi memori tambahannya konstan. Waktunya linear, tetapi waktu dan memori adalah dua hal yang berbeda.",
        en: "The method only creates result and x, however long xs is. So its extra memory is constant. Its time is linear, but time and memory are two different things.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-space-complexity-1-threes",
      prompt: {
        id: "add menambahkan satu nilai di akhir list. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "add adds one value to the end of a list. Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      explanation: {
        id: "Setiap kelipatan 3 menambah satu slot ke threes, sedangkan i tetap satu variabel yang nilainya diganti. Semakin besar n, semakin panjang list-nya.",
        en: "Every multiple of 3 adds one slot to threes, while i stays a single variable whose value is replaced. The bigger n is, the longer the list gets.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int n = 10;
    var threes = new ArrayList<Integer>();
    for (int i = 1; i <= n; i++) {
        if (i % 3 == 0) {
            threes.add(i);
        }
    }
    IO.println(threes.size());
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["i", "threes"] },
          { line: 6, visit: 2, variables: ["i", "threes"] },
          { line: 6, visit: 3, variables: ["i", "threes"] },
        ],
      },
    },
    {
      ...base,
      id: "java-space-complexity-1-tripled",
      prompt: { id: `n adalah panjang xs. ${extra.id}`, en: `n is the length of xs. ${extra.en}` },
      code: `int[] tripled(int[] xs) {
    int[] result = new int[xs.length];
    for (int i = 0; i < xs.length; i++) {
        result[i] = xs[i] * 3;
    }
    return result;
}

void main() {}`,
      choices: [{ prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" }, options: [growth[2], growth[0], growth[1]] }],
      explanation: {
        id: "result punya satu slot untuk setiap elemen xs, jadi memorinya linear. Satu nama variabel tidak berarti memorinya konstan. Yang dihitung adalah isi array-nya.",
        en: "result has one slot for every element of xs, so the memory is linear. One variable name does not mean constant memory. What counts is what the array holds.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-space-complexity-1-peak",
      prompt: {
        id: "Tulis semua output program. box.remove(box.size() - 1) menghapus nilai terakhir dari list. Math.max(a, b) memberi angka yang lebih besar.",
        en: "Write everything the program prints. box.remove(box.size() - 1) removes the last value of the list. Math.max(a, b) gives the larger number.",
      },
      explanation: {
        id: "List terisi sampai 4 nilai, lalu tiga nilai dihapus, lalu satu nilai ditambahkan. Panjang akhirnya 2, tetapi puncaknya 4. Total 5 nilai yang pernah ditambahkan bukan memori puncak, karena nilai yang sudah dihapus tidak dibutuhkan bersamaan.",
        en: "The list fills up to 4 values, then three values are removed, then one is added. The final size is 2, but the peak is 4. The 5 values added in total are not the peak memory, because removed values are not needed at the same time.",
      },
      task: {
        type: "output",
        code: `List<Integer> box = new ArrayList<>();
int peak = 0;

void add(int x) {
    box.add(x);
    peak = Math.max(peak, box.size());
}

void main() {
    add(1);
    add(2);
    add(3);
    add(4);
    box.remove(box.size() - 1);
    box.remove(box.size() - 1);
    box.remove(box.size() - 1);
    add(5);
    IO.println(box.size());
    IO.println(peak);
}`,
      },
    },
    {
      ...base,
      id: "java-space-complexity-1-grid",
      prompt: { id: `n adalah angka input. ${extra.id}`, en: `n is the input number. ${extra.en}` },
      code: `int[][] grid(int n) {
    int[][] rows = new int[n][n];
    return rows;
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Jumlah angka 0 yang tersimpan saat n = 6", en: "Number of zeros stored when n = 6" },
          options: [
            { id: "36", en: "36" },
            { id: "6", en: "6" },
            { id: "12", en: "12" },
          ],
        },
        { prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" }, options: growth },
      ],
      explanation: {
        id: "Ada n baris dan setiap baris punya n slot, jadi n x n = 36 angka saat n = 6. Tidak terlihat loop, tetapi new int[n][n] tetap membuat semua slot itu. Karena itu memorinya kuadratik.",
        en: "There are n rows and every row has n slots, so n x n = 36 numbers when n = 6. No loop is visible, but new int[n][n] still creates all those slots. That is why the memory is quadratic.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "java-space-complexity-1-peak-size",
      prompt: {
        id: "changes berisi perubahan banyaknya kotak di gudang: angka positif berarti kotak masuk, negatif berarti keluar. Gudang mulai kosong. Tulis peakSize(changes) yang mengembalikan jumlah kotak terbanyak yang pernah ada bersamaan. Jika changes kosong, kembalikan 0. Jumlah kotak tidak pernah negatif dan muat dalam int. Gunakan beberapa variabel saja, tanpa array atau list baru.",
        en: "changes holds the changes in the number of boxes in a warehouse: a positive number means boxes come in, a negative one means boxes leave. The warehouse starts empty. Write peakSize(changes), which returns the largest number of boxes present at the same time. If changes is empty, return 0. The number of boxes never goes below zero and fits in an int. Use only a few variables, without a new array or list.",
      },
      starter: `int peakSize(int[] changes) {
    return 0;
}`,
      solution: `int peakSize(int[] changes) {
    int size = 0;
    int peak = 0;
    for (int change : changes) {
        size += change;
        peak = Math.max(peak, size);
    }
    return peak;
}`,
      explanation: {
        id: "Simpan jumlah saat ini dan puncaknya, lalu perbarui puncak setelah setiap perubahan. Menjumlahkan semua angka positif memberi total yang pernah masuk, bukan puncaknya. Beberapa variabel cukup, jadi memori tambahannya konstan.",
        en: "Keep the current size and the peak, and update the peak after every change. Adding all positive numbers gives the total that ever came in, not the peak. A few variables are enough, so the extra memory is constant.",
      },
      task: {
        type: "code",
        tests: [
          { call: "peakSize(new int[]{4, 3, -5, 2})", expected: "7" },
          { call: "peakSize(new int[]{3, -3, 5})", expected: "5" },
          { call: "peakSize(new int[]{})", expected: "0", hidden: true },
          { call: "peakSize(new int[]{6, -6, 6, -6})", expected: "6", hidden: true },
          { call: "peakSize(new int[]{2, 2, 2})", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-space-complexity-1-stairs",
      prompt: {
        id: `${jagged.id} ${slots.id} Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana memorinya tumbuh?`,
        en: `${jagged.en} ${slots.en} How many are there for n = 7, what is the formula, and how does the memory grow?`,
      },
      explanation: {
        id: "Baris ke-r menyimpan r angka, jadi totalnya 1 + 2 + ... + n = n(n+1)/2, yaitu 28 untuk n = 7. Semua baris disimpan di rows. Memorinya kuadratik walaupun bentuknya segitiga, bukan persegi.",
        en: "Row r stores r numbers, so the total is 1 + 2 + ... + n = n(n+1)/2, which is 28 for n = 7. All rows are kept in rows. The memory is quadratic even though the shape is a triangle, not a square.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[][] rows = new int[n][];
    for (int r = 1; r <= n; r++) {
        int[] row = new int[r];
        for (int c = 0; c < r; c++) {
            row[c] = c;
            IO.println("slot");
        }
        rows[r - 1] = row;
    }
}`,
        call: "work(n)",
        n: 7,
        formula: "n(n+1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-space-complexity-1-narrow",
      prompt: {
        id: `${jagged.id} ${slots.id} Berapa jumlahnya untuk n = 5, apa rumusnya, dan bagaimana memorinya tumbuh?`,
        en: `${jagged.en} ${slots.en} How many are there for n = 5, what is the formula, and how does the memory grow?`,
      },
      ...varying(
        [4, 3],
        (int) => [int(2, 6), int(1, 5)],
        ([width, extraSlots]) => ({
          explanation: {
            id: `Setiap baris hanya menyimpan ${width} angka, berapa pun n, jadi ${width}n. Array header selalu berisi ${extraSlots}. Totalnya ${width * 5 + extraSlots} untuk n = 5. Array di dalam array tidak otomatis kuadratik.`,
            en: `Every row stores only ${width} numbers, whatever n is, so ${width}n. The header array always holds ${extraSlots}. The total is ${width * 5 + extraSlots} for n = 5. An array inside an array is not automatically quadratic.`,
          },
          task: {
            type: "complexity",
            code: `void work(int n) {
    int[] header = new int[${extraSlots}];
    for (int h = 0; h < header.length; h++) {
        header[h] = h;
        IO.println("slot");
    }
    int[][] rows = new int[n][];
    for (int r = 0; r < n; r++) {
        rows[r] = new int[${width}];
        for (int c = 0; c < ${width}; c++) {
            rows[r][c] = c;
            IO.println("slot");
        }
    }
}`,
            call: "work(n)",
            n: 5,
            formula: `${width}n+${extraSlots}`,
            growth: "linear",
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-space-complexity-1-temporary",
      prompt: predict,
      ...varying(
        [7, 5],
        (int) => [int(5, 12), int(3, 7)],
        ([turns, size]) => ({
          explanation: {
            id: `Setiap putaran membuat array temp baru berisi ${size} angka, lalu array itu tidak disimpan lagi. Total slot yang dibuat ${turns} x ${size} = ${turns * size}, tetapi yang dibutuhkan bersamaan hanya ${size}. Memori puncak tidak bertambah saat putarannya makin banyak.`,
            en: `Every turn makes a new temp array of ${size} numbers, and that array is not kept afterwards. ${turns} x ${size} = ${turns * size} slots are created in total, but only ${size} are needed at the same time. The peak memory does not grow with more turns.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int created = 0;
    int peak = 0;
    for (int t = 0; t < ${turns}; t++) {
        int[] temp = new int[${size}];
        created += temp.length;
        peak = Math.max(peak, temp.length);
    }
    IO.println(created);
    IO.println(peak);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-space-complexity-1-recent",
      prompt: {
        id: "recent.remove(0) menghapus nilai di posisi pertama list. get(0) membaca nilai pertama. Tulis semua output program.",
        en: "recent.remove(0) removes the value at the first position of the list. get(0) reads the first value. Write everything the program prints.",
      },
      ...varying(
        [6, 4],
        (int) => [int(5, 12), int(2, 6)],
        ([n, m]) => ({
          explanation: {
            id: `Setiap kali ukurannya menjadi 4, nilai terlama dibuang. Di akhir tersisa tiga nilai terbaru: ${(n - 2) * m}, ${(n - 1) * m}, ${n * m}. Berapa pun n, list tidak pernah lebih dari 4, jadi memorinya konstan.`,
            en: `Every time the size becomes 4, the oldest value is dropped. At the end the three newest values are left: ${(n - 2) * m}, ${(n - 1) * m}, ${n * m}. Whatever n is, the list never holds more than 4, so the memory is constant.`,
          },
          task: {
            type: "output",
            code: `void main() {
    var recent = new ArrayList<Integer>();
    for (int i = 1; i <= ${n}; i++) {
        recent.add(i * ${m});
        if (recent.size() > 3) {
            recent.remove(0);
        }
    }
    IO.println(recent.size());
    IO.println(recent.get(0) + " " + recent.get(2));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-space-complexity-1-two-per-turn",
      prompt: {
        id: "add menambahkan satu nilai di akhir list. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "add adds one value to the end of a list. Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      ...varying(
        [5, 3],
        (int) => [int(1, 9), int(2, 6)],
        ([a, m]) => ({
          explanation: {
            id: `Setiap putaran menambah dua slot: ${a} lalu ${a * m} di putaran pertama. Setelah 3 putaran ada 6 slot. Secara umum 2n slot, tetap linear walaupun ada dua add.`,
            en: `Every turn adds two slots: ${a} and then ${a * m} in the first turn. After 3 turns there are 6 slots. In general that is 2n slots, still linear although there are two adds.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    var data = new ArrayList<Integer>();
    for (int i = ${a}; i < ${a + 3}; i++) {
        data.add(i);
        data.add(i * ${m});
    }
    IO.println(data.size());
}`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["data"] },
              { line: 5, visit: 2, variables: ["data"] },
              { line: 5, visit: 3, variables: ["data"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-space-complexity-1-last-row",
      prompt: { id: `n adalah angka input. ${extra.id}`, en: `n is the input number. ${extra.en}` },
      code: `int[] lastRow(int n) {
    int[] row = new int[0];
    for (int r = 0; r < n; r++) {
        row = new int[n];
        for (int c = 0; c < n; c++) {
            row[c] = r + c;
        }
    }
    return row;
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Banyaknya slot array yang dibuat seluruhnya saat n = 5", en: "Array slots created in total when n = 5" },
          options: [
            { id: "25", en: "25" },
            { id: "5", en: "5" },
            { id: "10", en: "10" },
          ],
        },
        { prompt: { id: "Pertumbuhan memori puncak", en: "Growth of the peak memory" }, options: [growth[0], growth[2], growth[1]] },
      ],
      explanation: {
        id: "Ada 5 array dengan 5 slot, jadi 25 slot dibuat. Tetapi row hanya menunjuk array terbaru, dan array lama boleh dibersihkan. Memori puncaknya linear, sementara waktunya kuadratik.",
        en: "There are 5 arrays of 5 slots, so 25 slots are created. But row only points to the newest array, and the old ones may be cleaned up. The peak memory is linear, while the time is quadratic.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "java-space-complexity-1-copy-or-loop",
      prompt: {
        id: `n adalah panjang xs. Arrays.copyOf(xs, panjang) membuat array baru berisi salinan xs. ${extra.id}`,
        en: `n is the length of xs. Arrays.copyOf(xs, length) makes a new array with a copy of xs. ${extra.en}`,
      },
      code: `int first(int[] xs) {
    int[] copy = Arrays.copyOf(xs, xs.length + 1);
    return copy[0];
}

int pairs(int[] xs) {
    int count = 0;
    for (int i = 0; i < xs.length; i++) {
        for (int j = 0; j < xs.length; j++) {
            count++;
        }
    }
    return count;
}

void main() {}`,
      choices: [
        { prompt: { id: "Memori tambahan first(xs)", en: "Extra memory of first(xs)" }, options: growth },
        { prompt: { id: "Memori tambahan pairs(xs)", en: "Extra memory of pairs(xs)" }, options: growth },
      ],
      explanation: {
        id: "first tidak punya loop, tetapi Arrays.copyOf membuat array berisi n + 1 slot, jadi memorinya linear. pairs berputar n² kali, tetapi hanya menyimpan count, i, dan j, jadi memorinya konstan. Banyaknya loop tidak menentukan memori.",
        en: "first has no loop, but Arrays.copyOf makes an array of n + 1 slots, so its memory is linear. pairs takes n² turns but only keeps count, i and j, so its memory is constant. The number of loops does not decide the memory.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-space-complexity-1-row-totals",
      prompt: {
        id: "Sebuah grid punya rows baris dan cols kolom, keduanya antara 0 dan 100. Nilai sel di baris r kolom c (mulai dari 0) adalah 2 * r + c. Tulis rowTotals(rows, cols) yang mengembalikan array berisi jumlah setiap baris. Jangan simpan grid-nya. Jika rows 0, kembalikan array kosong. Jika cols 0, setiap jumlah adalah 0.",
        en: "A grid has rows rows and cols columns, both between 0 and 100. The value of the cell in row r, column c (starting at 0) is 2 * r + c. Write rowTotals(rows, cols), which returns an array with the total of every row. Do not store the grid. If rows is 0, return an empty array. If cols is 0, every total is 0.",
      },
      starter: `int[] rowTotals(int rows, int cols) {
    return new int[0];
}`,
      solution: `int[] rowTotals(int rows, int cols) {
    int[] totals = new int[rows];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            totals[r] += 2 * r + c;
        }
    }
    return totals;
}`,
      explanation: {
        id: "Setiap sel langsung ditambahkan ke jumlah barisnya, lalu dilupakan. Yang disimpan hanya satu angka per baris, jadi memorinya sebanding dengan rows, bukan rows x cols.",
        en: "Every cell is added straight into the total of its row and then forgotten. Only one number per row is kept, so the memory is in proportion to rows, not rows x cols.",
      },
      task: {
        type: "code",
        tests: [
          { call: "rowTotals(2, 3)", expected: "new int[]{3, 9}" },
          { call: "rowTotals(3, 1)", expected: "new int[]{0, 2, 4}" },
          { call: "rowTotals(0, 4)", expected: "new int[]{}", hidden: true },
          { call: "rowTotals(3, 0)", expected: "new int[]{0, 0, 0}", hidden: true },
          { call: "rowTotals(1, 5)", expected: "new int[]{10}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-space-complexity-1-fix-grid",
      prompt: {
        id: "makeGrid(rows, cols) harus mengembalikan rows baris berisi cols angka, dengan sel di baris r kolom c bernilai r + c. rows dan cols antara 0 dan 100. new int[rows][] membuat tempat untuk baris-baris yang belum diisi. Kode ini salah. Perbaiki.",
        en: "makeGrid(rows, cols) must return rows rows of cols numbers, where the cell in row r, column c is r + c. rows and cols are between 0 and 100. new int[rows][] makes places for rows that are not filled in yet. This code is wrong. Fix it.",
      },
      starter: `int[][] makeGrid(int rows, int cols) {
    int[][] grid = new int[rows][];
    int[] row = new int[cols];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            row[c] = r + c;
        }
        grid[r] = row;
    }
    return grid;
}`,
      solution: `int[][] makeGrid(int rows, int cols) {
    int[][] grid = new int[rows][];
    for (int r = 0; r < rows; r++) {
        int[] row = new int[cols];
        for (int c = 0; c < cols; c++) {
            row[c] = r + c;
        }
        grid[r] = row;
    }
    return grid;
}`,
      explanation: {
        id: "Hanya ada satu array row, dan semua posisi di grid menunjuk array yang sama, sehingga semua baris menampilkan isi terakhir. row harus dibuat di dalam loop luar. Grid yang benar memakai rows x cols slot.",
        en: "There is only one row array, and every position of grid points to that same array, so all rows show its last content. row must be created inside the outer loop. A correct grid uses rows x cols slots.",
      },
      task: {
        type: "code",
        tests: [
          { call: "makeGrid(2, 3)", expected: "new int[][]{{0, 1, 2}, {1, 2, 3}}" },
          { call: "makeGrid(3, 1)", expected: "new int[][]{{0}, {1}, {2}}" },
          { call: "makeGrid(0, 3)", expected: "new int[][]{}", hidden: true },
          { call: "makeGrid(3, 0)", expected: "new int[][]{{}, {}, {}}", hidden: true },
          { call: "makeGrid(1, 2)", expected: "new int[][]{{0, 1}}", hidden: true },
        ],
      },
    },
  ],
};

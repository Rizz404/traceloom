import type { LevelContent } from "../types";

const base = { version: 1, level: "space-complexity-1" };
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
  ],
};

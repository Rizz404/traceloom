import type { LevelContent } from "../types";

const base = { version: 1, level: "big-o-2" };
const sizes = {
  id: "a berisi n elemen dan b berisi m elemen. Keduanya ArrayList. n dan m tidak saling bergantung. `contains` pada ArrayList bisa memeriksa seluruh list. Pilih Big O waktu yang paling ketat untuk worst case.",
  en: "a has n elements and b has m elements. Both are an ArrayList. n and m do not depend on each other. `contains` on an ArrayList may check the whole list. Pick the tightest worst case time Big O.",
};
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const bigO2: LevelContent = {
  lesson: {
    level: "big-o-2",
    sections: [
      {
        title: { id: "Tambah atau kali", en: "Add or multiply" },
        body: {
          id: "Bayangkan membersihkan rumah. Menyapu lalu mengepel berarti waktunya dijumlahkan. Tetapi mengelap setiap jendela di setiap lantai berarti jumlah lantai dikali jendela per lantai.\n\nKode juga begitu. Bagian yang berjalan berurutan dijumlahkan. Loop di dalam loop dikalikan. Sederhanakan setelah itu.\n\nDi program ini loop di baris 4 berjalan 3 kali. Loop bersarang di baris 7 sampai 11 menambah 3 x 3 = 9. Hasil akhirnya 12. Secara umum `n + n²`, yaitu `O(n²)`.",
          en: "Picture cleaning the house. Sweeping and then mopping means the times add up. But wiping every window on every floor means floors times windows per floor.\n\nCode is the same. Parts that run one after another are added. A loop inside a loop is multiplied. Simplify only after that.\n\nIn this program the loop on line 4 runs 3 times. The nested loops on lines 7 to 11 add 3 x 3 = 9. The final result is 12. In general it is `n + n²`, which is `O(n²)`.",
        },
        code: `void main() {
    int n = 3;
    int steps = 0;
    for (int i = 0; i < n; i++) {
        steps++;
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            steps++;
        }
    }
    IO.println(steps);
}`,
      },
      {
        title: { id: "Dua ukuran input", en: "Two input sizes" },
        body: {
          id: "Kalau method menerima dua array yang panjangnya bebas, beri dua nama: `n` dan `m`. Melewati keduanya secara berurutan adalah `O(n + m)`. Memasangkan setiap elemen keduanya adalah `O(n × m)`.\n\nJangan menyingkatnya menjadi `O(n²)`. Kalau `n` = 1000000 dan `m` = 2, `n × m` hanya 2000000, jauh dari `n²`.\n\nUntuk `O(n + m)`, jangan buang `m`, karena kamu tidak tahu mana yang lebih besar.",
          en: "When a method takes two arrays with unrelated lengths, give them two names: `n` and `m`. Walking through both one after the other is `O(n + m)`. Pairing every element of one with every element of the other is `O(n × m)`.\n\nDo not shorten it to `O(n²)`. If `n` = 1000000 and `m` = 2, then `n × m` is only 2000000, far from `n²`.\n\nIn `O(n + m)`, do not drop `m`, because you do not know which one is larger.",
        },
      },
      {
        title: { id: "Biaya yang tersembunyi", en: "Hidden costs" },
        body: {
          id: "Satu baris pendek bisa berisi loop. Pada `ArrayList`, `contains` dan `indexOf` memeriksa elemen satu per satu, jadi worst case-nya `O(n)`. `add(0, x)` dan `remove(0)` juga `O(n)` karena elemen lain harus digeser. `add(x)` di akhir rata-rata `O(1)`. `Arrays.copyOf` menyalin elemen, jadi biayanya sebanding dengan panjang array baru. `Arrays.sort` dan `Collections.sort` biasanya `O(n log n)`.\n\nPada `HashSet` dan `HashMap`, dua struktur data yang akan kamu pelajari nanti, pencarian rata-rata `O(1)`. Untuk teks, `text += piece` membuat `String` baru dan menyalin semua hurufnya. Di dalam loop panjang, pakai `StringBuilder` dengan `append`.\n\nKalau baris yang mahal ada di dalam loop, biayanya dikalikan. Program ini mencari angka yang ada di kedua list. `List.of(...)` membuat list berisi nilai di dalam kurung. Baris 6 memakai `contains` untuk setiap elemen `a`. Outputnya 2, tetapi pekerjaannya bisa sampai `n × m`.",
          en: "One short line can hold a loop. On an `ArrayList`, `contains` and `indexOf` check elements one by one, so their worst case is `O(n)`. `add(0, x)` and `remove(0)` are also `O(n)` because the other elements have to shift. `add(x)` at the end is `O(1)` on average. `Arrays.copyOf` copies elements, so its cost matches the length of the new array. `Arrays.sort` and `Collections.sort` are normally `O(n log n)`.\n\nOn a `HashSet` or a `HashMap`, two data structures you will learn later, a lookup is `O(1)` on average. For text, `text += piece` makes a new `String` and copies all its characters. In a long loop, use `StringBuilder` with `append`.\n\nWhen a costly line is inside a loop, the costs multiply. This program looks for numbers that are in both lists. `List.of(...)` makes a list of the values in the parentheses. Line 6 uses `contains` for every element of `a`. The output is 2, but the work can reach `n × m`.",
        },
        code: `void main() {
    List<Integer> a = List.of(1, 2, 3);
    List<Integer> b = List.of(3, 4, 1, 9);
    int shared = 0;
    for (int x : a) {
        if (b.contains(x)) {
            shared++;
        }
    }
    IO.println(shared);
}`,
      },
      {
        title: { id: "Big O lebih rendah tidak selalu lebih cepat", en: "A lower Big O is not always faster" },
        body: {
          id: "Misalkan cara A butuh `2n + 100` langkah dan cara B butuh `n²` langkah. Untuk `n` = 5, A butuh 110 dan B hanya 25. Untuk `n` = 20, A butuh 140 dan B butuh 400.\n\nBig O memberi tahu siapa yang menang saat `n` membesar. Untuk input kecil, konstanta bisa membalik urutannya. Kalau ukurannya pasti kecil, kode yang lebih sederhana sering jadi pilihan yang wajar.",
          en: "Say way A needs `2n + 100` steps and way B needs `n²` steps. For `n` = 5, A needs 110 and B only 25. For `n` = 20, A needs 140 and B needs 400.\n\nBig O tells you who wins as `n` gets bigger. On small inputs, constants can flip the order. When the size is surely small, the simpler code is often a fair choice.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tandai setiap loop, termasuk yang tersembunyi di method bawaan. Tanyakan ukuran mana yang dilewati masing-masing. Jumlahkan bagian berurutan, kalikan bagian bersarang, lalu buang konstanta dan suku yang lebih lambat dari variabel yang sama.\n\nKesalahan umum: menghitung loop yang terlihat saja, dan memakai satu huruf untuk dua ukuran yang berbeda.",
          en: "Mark every loop, including the ones hidden in built-in methods. Ask which size each one walks through. Add parts in sequence, multiply nested parts, then drop constants and slower terms of the same variable.\n\nCommon mistakes: counting only the visible loops, and using one letter for two different sizes.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-big-o-2-add-multiply",
      prompt: {
        id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 6, what is the exact formula, and how does it grow?",
      },
      explanation: {
        id: "Loop pertama berdiri sendiri dan memberi n. Loop bersarang memberi n x n. Keduanya berurutan, jadi dijumlahkan: n² + n, yaitu 42 untuk n = 6, dan O(n²). Kesalahan umum adalah mengalikan ketiga loop menjadi n³.",
        en: "The first loop stands alone and gives n. The nested loops give n x n. They run in sequence, so they add up: n² + n, which is 42 for n = 6, and O(n²). A common mistake is to multiply all three loops into n³.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    for (int i = 0; i < n; i++) {
        IO.println("load " + i);
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            IO.println("pair " + i + " " + j);
        }
    }
}`,
        call: "work(n)",
        n: 6,
        formula: "n^2+n",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-big-o-2-two-inputs",
      prompt: {
        id: "a berisi n elemen dan b berisi m elemen. n dan m tidak saling bergantung. Pilih Big O waktu yang paling ketat untuk tiap method.",
        en: "a has n elements and b has m elements. n and m do not depend on each other. Pick the tightest time Big O for each method.",
      },
      code: `void inSequence(int[] a, int[] b) {
    for (int x : a) {
        IO.println(x);
    }
    for (int y : b) {
        IO.println(y);
    }
}

void nested(int[] a, int[] b) {
    for (int x : a) {
        for (int y : b) {
            IO.println(x + " " + y);
        }
    }
}

void main() {}`,
      choices: [
        { prompt: { id: "inSequence", en: "inSequence" }, options: options("O(n)", "O(n + m)", "O(n × m)", "O(n²)") },
        { prompt: { id: "nested", en: "nested" }, options: options("O(n²)", "O(n + m)", "O(n × m)", "O(m)") },
      ],
      explanation: {
        id: "Loop yang berurutan dijumlahkan menjadi O(n + m). Loop bersarang dikalikan menjadi O(n × m). Menulis O(n²) berarti menganggap m sama dengan n, padahal keduanya bisa sangat berbeda.",
        en: "Loops in sequence add up to O(n + m). Nested loops multiply to O(n × m). Writing O(n²) assumes m equals n, while the two can be very different.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-big-o-2-hidden-contains",
      prompt: sizes,
      code: `int countShared(ArrayList<Integer> a, ArrayList<Integer> b) {
    int shared = 0;
    for (int x : a) {
        if (b.contains(x)) {
            shared++;
        }
    }
    return shared;
}

void main() {}`,
      choices: [{ prompt: { id: "Big O", en: "Big O" }, options: options("O(n)", "O(n + m)", "O(m)", "O(n × m)") }],
      explanation: {
        id: "Hanya ada satu loop yang terlihat, tetapi `b.contains(x)` adalah loop tersembunyi atas list b. Untuk setiap dari n elemen, sampai m elemen diperiksa, jadi O(n × m).",
        en: "Only one loop is visible, but `b.contains(x)` is a hidden loop over the list b. For each of the n elements, up to m elements are checked, so it is O(n × m).",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-big-o-2-hidden-copy",
      prompt: {
        id: "Arrays.copyOf(items, k) membuat array baru berisi salinan k elemen pertama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
        en: "Arrays.copyOf(items, k) makes a new array with copies of the first k elements. Fill in the variables right after the given line has run. Write an array like [1, 2].",
      },
      explanation: {
        id: "Setiap copyOf menyalin i + 1 elemen, jadi total salinan adalah 1, 3, 6, lalu 10. Satu baris di dalam loop bisa bekerja sebanyak n elemen, sehingga total kerjanya O(n²), bukan O(n).",
        en: "Each copyOf copies i + 1 elements, so the total copied is 1, 3, 6 and then 10. One line inside a loop can handle up to n elements, so the total work is O(n²), not O(n).",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] items = {4, 7, 1, 8};
    int copied = 0;
    for (int i = 0; i < items.length; i++) {
        int[] part = Arrays.copyOf(items, i + 1);
        copied += part.length;
    }
}`,
        checkpoints: [
          { line: 6, visit: 2, variables: ["i", "copied"] },
          { line: 6, visit: 3, variables: ["part", "copied"] },
          { line: 6, visit: 4, variables: ["i", "copied"] },
        ],
      },
    },
    {
      ...base,
      id: "java-big-o-2-small-input",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      explanation: {
        id: "linear melakukan 3n + 60 langkah dan quadratic n² langkah. Di n = 5 yang kuadratik jauh lebih sedikit: 25 melawan 75. Di n = 20 urutannya terbalik: 400 melawan 120. Big O yang lebih rendah menang untuk n besar, belum tentu untuk n kecil.",
        en: "linear does 3n + 60 steps and quadratic does n². At n = 5 the quadratic one does far fewer: 25 against 75. At n = 20 the order flips: 400 against 120. A lower Big O wins for large n, not necessarily for small n.",
      },
      task: {
        type: "output",
        code: `int linear(int n) {
    return 3 * n + 60;
}

int quadratic(int n) {
    return n * n;
}

void main() {
    IO.println(linear(5) + " " + quadratic(5));
    IO.println(linear(20) + " " + quadratic(20));
}`,
      },
    },
    {
      ...base,
      id: "java-big-o-2-combined",
      prompt: sizes,
      code: `int score(ArrayList<Integer> a, ArrayList<Integer> b) {
    int total = 0;
    for (int x : a) {
        for (int k = 0; k < 50; k++) {
            total += x;
        }
    }
    for (int y : b) {
        if (b.contains(y * 2)) {
            total++;
        }
    }
    return total;
}

void main() {}`,
      choices: [{ prompt: { id: "Big O", en: "Big O" }, options: options("O(n × m)", "O(n + m)", "O(n + m²)", "O(n × m²)") }],
      explanation: {
        id: "Bagian pertama melakukan 50n langkah, yaitu O(n). Bagian kedua memanggil `contains` pada list b sebanyak m kali, yaitu O(m²). Keduanya berurutan sehingga dijumlahkan, dan tidak ada yang bisa dibuang karena n dan m tidak saling bergantung.",
        en: "The first part does 50n steps, which is O(n). The second part calls `contains` on the list b m times, which is O(m²). They run in sequence so they add up, and neither can be dropped because n and m are independent.",
      },
      task: { type: "choice", answers: [2] },
    },
  ],
};

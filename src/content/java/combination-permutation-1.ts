import type { LevelContent } from "../types";

const base = { version: 1, level: "combination-permutation-1" };

export const combinationPermutation1: LevelContent = {
  lesson: {
    level: "combination-permutation-1",
    sections: [
      {
        title: { id: "Memilih topping", en: "Picking toppings" },
        body: {
          id: "Kamu memesan es krim dengan tiga topping yang tersedia. Boleh tanpa topping, satu, dua, atau semuanya. Setiap pilihan itu adalah subset.\n\nKeju lalu cokelat sama saja dengan cokelat lalu keju. Pada combination, urutan tidak penting. Combination adalah subset dengan ukuran tertentu, misalnya tepat dua topping.\n\nTiap elemen punya dua kemungkinan, diambil atau tidak. Jadi n elemen punya 2^n subset. Untuk 3 elemen ada 8.\n\nAngka itu muncul dari perkalian: 2 pilihan untuk topping pertama, dikali 2 untuk yang kedua, dikali 2 untuk yang ketiga. Menambah satu topping baru membuat jumlah subset berlipat dua, karena setiap subset lama bisa muncul dengan atau tanpa topping baru itu.\n\nSubset kosong juga dihitung. Memesan tanpa topping tetap merupakan satu pilihan yang sah. Lupa menghitungnya membuat jawabanmu kurang satu. Untuk memeriksa hasil programmu, hitung jumlah subset yang tercetak lalu bandingkan dengan 2^n.",
          en: "You order ice cream with three toppings on offer. You may take none, one, two or all. Each such pick is a subset.\n\nCheese then chocolate is the same as chocolate then cheese. In a combination, order does not matter. A combination is a subset of a set size, for example exactly two toppings.\n\nEach element has two options, taken or not. So n elements have 2^n subsets. For 3 elements there are 8.\n\nThe number comes from multiplying: 2 options for the first topping, times 2 for the second, times 2 for the third. Adding one new topping doubles the number of subsets, because every old subset can appear with or without it.\n\nThe empty subset counts too. Ordering no topping is still a valid choice. Forgetting it leaves your answer one short. To check your program, count the printed subsets and compare the number with 2^n.",
        },
      },
      {
        title: { id: "Ambil atau lewati", en: "Take or skip" },
        body: {
          id: "Cara paling langsung adalah memutuskan satu elemen per level. Cabang pertama mengambilnya, cabang kedua melewatinya.\n\nProgram di bawah memakai teks `ab`. Jejaknya: ambil a, ambil b, cetak `[ab]`. Lewati b, cetak `[a]`. Kembali, lewati a, ambil b, cetak `[b]`. Terakhir lewati keduanya, cetak `[]`.\n\nHanya ujung pohon yang mencetak, sehingga setiap subset muncul tepat sekali.",
          en: "The most direct way decides one element per level. The first branch takes it and the second skips it.\n\nThe program below uses the text `ab`. The trace: take a, take b, print `[ab]`. Skip b, print `[a]`. Go back, skip a, take b, print `[b]`. Finally skip both and print `[]`.\n\nOnly the ends of the tree print, so every subset appears exactly once.",
        },
        code: `void go(String items, int i, String picked) {
    if (i == items.length()) {
        IO.println("[" + picked + "]");
        return;
    }
    go(items, i + 1, picked + items.charAt(i));
    go(items, i + 1, picked);
}

void main() {
    go("ab", 0, "");
}`,
      },
      {
        title: { id: "Combination dengan start", en: "Combinations with start" },
        body: {
          id: "Untuk memilih tepat k elemen, loop mulai dari `start`, dan pemanggilan berikutnya memakai `i + 1`. Artinya pilihan berikutnya selalu di sebelah kanan. Itu sebabnya `ba` tidak muncul setelah `ab`.\n\nProgram di bawah memilih 2 dari `abc` dan mencetak `ab`, `ac`, `bc`.\n\nKalau baris 7 memakai `i`, huruf yang sama boleh diulang. Kalau loop selalu mulai dari 0, urutan yang berbeda ikut dihitung.",
          en: "To pick exactly k elements, the loop begins at `start` and the next call gets `i + 1`. So the next pick is always to the right. That is why `ba` never appears after `ab`.\n\nThe program below picks 2 from `abc` and prints `ab`, `ac` and `bc`.\n\nIf line 7 passed `i`, the same letter could repeat. If the loop always began at 0, different orders would be counted too.",
        },
        code: `void go(String items, int start, String text) {
    if (text.length() == 2) {
        IO.println(text);
        return;
    }
    for (int i = start; i < items.length(); i++) {
        go(items, i + 1, text + items.charAt(i));
    }
}

void main() {
    go("abc", 0, "");
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tanyakan dua hal: apakah urutan penting, dan bolehkah satu elemen dipakai berulang?\n\nUntuk semua subset, pikirkan ambil atau lewati. Untuk ukuran k, pakai `start` dan berhenti saat panjangnya k.\n\nJumlah subset berlipat dua setiap tambah satu elemen, jadi cara ini hanya praktis untuk input kecil.",
          en: "Ask two things: does order matter, and may one element be used again?\n\nFor all subsets, think take or skip. For size k, use `start` and stop when the length is k.\n\nThe number of subsets doubles with each extra element, so this is practical only for small inputs.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-combination-permutation-1-subset-order",
      prompt: {
        id: "Tulis semua output program, satu baris per `IO.println()`.",
        en: "Write everything the program prints, one line per `IO.println()`.",
      },
      explanation: {
        id: "Setiap pemanggilan mencetak subset saat ini sebelum menambah elemen. Recursion menyelesaikan semua subset yang diawali 4 dulu, baru pindah ke 5 lalu 6. Subset kosong tercetak pertama sebagai `[]`.",
        en: "Every call prints the current subset before adding elements. The recursion finishes all subsets that start with 4 first, then moves to 5 and 6. The empty subset prints first as `[]`.",
      },
      task: {
        type: "output",
        code: `void go(int[] items, List<Integer> path, int start) {
    IO.println(path);
    for (int i = start; i < items.length; i++) {
        path.add(items[i]);
        go(items, path, i + 1);
        path.removeLast();
    }
}

void main() {
    go(new int[]{4, 5, 6}, new ArrayList<>(), 0);
}`,
      },
    },
    {
      ...base,
      id: "java-combination-permutation-1-count",
      prompt: {
        id: "Ada 5 buah berbeda. Urutan pemilihan tidak penting.",
        en: "There are 5 different fruits. The order of picking does not matter.",
      },
      choices: [
        {
          prompt: { id: "Banyaknya semua subset, termasuk yang kosong", en: "Number of all subsets, including the empty one" },
          options: [
            { id: "10", en: "10" },
            { id: "32", en: "32" },
            { id: "120", en: "120" },
          ],
        },
        {
          prompt: { id: "Banyaknya cara memilih tepat 2 buah", en: "Number of ways to pick exactly 2 fruits" },
          options: [
            { id: "10", en: "10" },
            { id: "20", en: "20" },
            { id: "25", en: "25" },
          ],
        },
      ],
      explanation: {
        id: "Tiap buah punya dua pilihan, ambil atau tidak, jadi 2^5 = 32 subset. Untuk dua buah ada 5 × 4 = 20 urutan, dibagi 2 karena urutan tidak penting, hasilnya 10.",
        en: "Each fruit has two options, take it or not, so there are 2^5 = 32 subsets. For two fruits there are 5 × 4 = 20 ordered picks, divided by 2 because order does not matter, which gives 10.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-combination-permutation-1-pair-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "Fill in the variables right after the given line has run. Write lists like [1, 2].",
      },
      explanation: {
        id: "Parameter `start` membuat pilihan berikutnya selalu berada di kanan pilihan sebelumnya. Pasangan yang terbentuk adalah [2, 4], [2, 8], lalu [4, 8]. Pasangan seperti [8, 4] tidak pernah muncul.",
        en: "The `start` parameter keeps the next pick to the right of the previous one. The pairs formed are [2, 4], [2, 8] and then [4, 8]. A pair like [8, 4] never appears.",
      },
      task: {
        type: "trace",
        code: `int[] items = {2, 4, 8};
List<Integer> path = new ArrayList<>();
int count = 0;

void go(int start) {
    if (path.size() == 2) {
        count++;
        return;
    }
    for (int i = start; i < items.length; i++) {
        path.add(items[i]);
        go(i + 1);
        path.removeLast();
    }
}

void main() {
    go(0);
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["path", "count"] },
          { line: 7, visit: 2, variables: ["path", "count"] },
          { line: 7, visit: 3, variables: ["path", "count"] },
        ],
      },
    },
    {
      ...base,
      id: "java-combination-permutation-1-subset-logs",
      prompt: {
        id: "Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `IO.println()` calls when `work(n)` is called once. How many are there for n = 7, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Setiap level bercabang dua: ambil atau lewati. Setelah n level ada 2^n ujung, dan hanya ujung yang mencetak. Menambah satu elemen menggandakan jumlahnya, jadi eksponensial.",
        en: "Every level splits in two: take or skip. After n levels there are 2^n ends, and only the ends print. One more element doubles the count, so it is exponential.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    go(n, 0, 0);
}

void go(int n, int i, int size) {
    if (i == n) {
        IO.println(size);
        return;
    }
    go(n, i + 1, size + 1);
    go(n, i + 1, size);
}`,
        call: "work(n)",
        n: 7,
        formula: "2^n",
        growth: "exponential",
      },
    },
    {
      ...base,
      id: "java-combination-permutation-1-reuse",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void go(List<String> result, int start, String text) {
    if (text.length() == 2) {
        result.add(text);
        return;
    }
    for (int i = start; i < 3; i++) {
        go(result, i, text + "xyz".charAt(i));
    }
}

void main() {
    List<String> result = new ArrayList<>();
    go(result, 0, "");
    IO.println(String.join(" ", result));
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "xy xz yz", en: "xy xz yz" },
            { id: "xx xy xz yx yy yz zx zy zz", en: "xx xy xz yx yy yz zx zy zz" },
            { id: "xy xz yx yz zx zy", en: "xy xz yx yz zx zy" },
            { id: "xx xy xz yy yz zz", en: "xx xy xz yy yz zz" },
          ],
        },
      ],
      explanation: {
        id: "Pemanggilan memakai `i`, bukan `i + 1`, sehingga huruf yang sama boleh dipilih lagi. `start` tetap mencegah mundur ke huruf sebelumnya, jadi `yx` tidak muncul.",
        en: "The call passes `i`, not `i + 1`, so the same letter may be picked again. `start` still prevents going back to an earlier letter, so `yx` does not appear.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-combination-permutation-1-combine",
      prompt: {
        id: "`combine(int n, int k)` harus mengembalikan semua cara memilih `k` angka berbeda dari 1 sampai `n`, sebagai `List<List<Integer>>`. Tiap kombinasi berurutan menaik, dan daftar kombinasinya juga berurutan menaik dibandingkan dari angka pertama. `n` ≥ 0 dan `k` ≥ 0. Untuk `k` = 0 hasilnya `[[]]`, dan untuk `k > n` hasilnya `[]`. Kamu boleh menambah method bantu.",
        en: "`combine(int n, int k)` must return every way to pick `k` different numbers from 1 to `n`, as a `List<List<Integer>>`. Each combination is in ascending order, and the combinations are also in ascending order, compared from the first number. `n` ≥ 0 and `k` ≥ 0. For `k` = 0 the result is `[[]]`, and for `k > n` it is `[]`. You may add helper methods.",
      },
      starter: `List<List<Integer>> combine(int n, int k) {
    return new ArrayList<>();
}`,
      solution: `List<List<Integer>> combine(int n, int k) {
    List<List<Integer>> result = new ArrayList<>();
    go(n, k, 1, new ArrayList<>(), result);
    return result;
}

void go(int n, int k, int start, List<Integer> path, List<List<Integer>> result) {
    if (path.size() == k) {
        result.add(new ArrayList<>(path));
        return;
    }
    for (int x = start; x <= n; x++) {
        path.add(x);
        go(n, k, x + 1, path, result);
        path.removeLast();
    }
}`,
      explanation: {
        id: "Pilih angka `x`, lalu hanya pertimbangkan angka yang lebih besar. Saat `path` berisi `k` angka, simpan salinannya dengan `new ArrayList<>(path)`. Menyimpan `path` tanpa salinan membuat semua hasil kosong.",
        en: "Pick a number `x`, then only consider larger numbers. When `path` holds `k` numbers, store a copy with `new ArrayList<>(path)`. Storing `path` without copying leaves every result empty.",
      },
      task: {
        type: "code",
        tests: [
          {
            call: "combine(4, 2)",
            expected: "List.of(List.of(1, 2), List.of(1, 3), List.of(1, 4), List.of(2, 3), List.of(2, 4), List.of(3, 4))",
          },
          { call: "combine(3, 3)", expected: "List.of(List.of(1, 2, 3))" },
          { call: "combine(0, 0)", expected: "List.of(List.of())", hidden: true },
          { call: "combine(2, 3)", expected: "List.of()", hidden: true },
          { call: "combine(3, 1)", expected: "List.of(List.of(1), List.of(2), List.of(3))", hidden: true },
        ],
      },
    },
  ],
};

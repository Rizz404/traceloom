import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "combination-permutation-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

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
    {
      ...base,
      id: "java-combination-permutation-1-skip-first",
      prompt: predict,
      ...varying(
        [2, 5, 11],
        (int) => [int(1, 3), int(4, 6), int(10, 14)],
        ([x, y, z]) => ({
          explanation: {
            id: `Di sini cabang lewati dipanggil lebih dulu. Jadi subset kosong (total 0) tercetak pertama dan subset penuh (total ${x + y + z}) terakhir. Keputusan untuk elemen terakhir paling cepat berubah, sehingga ${z} muncul sebelum ${y}.`,
            en: `Here the skip branch is called first. So the empty subset (total 0) prints first and the full one (total ${x + y + z}) last. The decision for the last element changes fastest, so ${z} shows up before ${y}.`,
          },
          task: {
            type: "output",
            code: `void go(int[] items, int i, int total) {
    if (i == items.length) {
        IO.println(total);
        return;
    }
    go(items, i + 1, total);
    go(items, i + 1, total + items[i]);
}

void main() {
    go(new int[]{${x}, ${y}, ${z}}, 0, 0);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-combination-permutation-1-first-count",
      prompt: predict,
      ...varying(
        [12, 6, 3],
        (int) => [int(4, 40), int(4, 6), int(2, 3)],
        ([p, length, k]) => {
          const items = [p, p + 3, p + 5, p + 9, p + 10, p + 15].slice(0, length);
          const ways = (right: number) => (k === 2 ? right : (right * (right - 1)) / 2);
          return {
            explanation: {
              id: `Tiap baris menghitung kombinasi ${k} angka yang angka pertamanya adalah angka itu. Sisanya hanya boleh diambil dari sebelah kanan. Jadi ${items[0]} mendapat ${ways(length - 1)} dan ${items[1]} mendapat ${ways(length - 2)}. ${k === 2 ? "Angka terakhir tidak punya angka di kanannya" : "Dua angka terakhir tidak punya cukup angka di kanannya"}, jadi hasilnya 0.`,
              en: `Each line counts the combinations of ${k} numbers whose first number is that one. The rest may only come from the right. So ${items[0]} gets ${ways(length - 1)} and ${items[1]} gets ${ways(length - 2)}. ${k === 2 ? "The last number has no number to its right" : "The last two numbers do not have enough numbers to their right"}, so the result is 0.`,
            },
            task: {
              type: "output",
              code: `int[] items = {${items.join(", ")}};

int count(int start, int size) {
    if (size == ${k}) {
        return 1;
    }
    int total = 0;
    for (int i = start; i < items.length; i++) {
        total += count(i + 1, size + 1);
    }
    return total;
}

void main() {
    for (int i = 0; i < items.length; i++) {
        IO.println(items[i] + " " + count(i + 1, 1));
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-combination-permutation-1-no-copy",
      prompt: predict,
      explanation: {
        id: "Ada 3 hasil, tetapi ketiganya adalah list `path` yang sama, bukan salinan. Setelah recursion selesai, semua elemen sudah di-pop, jadi `path` kosong. Simpan salinannya dengan `new ArrayList<>(path)`.",
        en: "There are 3 results, but all three are the same list `path`, not copies. After the recursion ends every element has been popped, so `path` is empty. Store a copy with `new ArrayList<>(path)`.",
      },
      task: {
        type: "output",
        code: `int[] items = {1, 2, 3};
List<Integer> path = new ArrayList<>();
List<List<Integer>> result = new ArrayList<>();

void go(int start) {
    if (path.size() == 2) {
        result.add(path);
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
    IO.println(result.size());
    IO.println(result);
}`,
      },
    },
    {
      ...base,
      id: "java-combination-permutation-1-leaf-trace",
      prompt: {
        id: fill.id + " Tulis list seperti [1, 2].",
        en: fill.en + " Write lists like [1, 2].",
      },
      ...varying(
        [3, 5, 9],
        (int) => {
          const a = int(1, 9);
          const b = a + int(1, 5);
          return [a, b, b + int(1, 5)];
        },
        ([a, b, c]) => ({
          explanation: {
            id: `Cabang ambil selalu lebih dulu. Ujung ke-1 berisi ketiga angka, ujung ke-2 [${a}, ${b}], ke-3 [${a}, ${c}], ke-4 [${a}], ke-5 [${b}, ${c}], dan ke-6 [${b}]. Setelah pop, elemen itu tidak ikut lagi di cabang lewati.`,
            en: `The take branch always comes first. End 1 holds all three numbers, end 2 [${a}, ${b}], end 3 [${a}, ${c}], end 4 [${a}], end 5 [${b}, ${c}] and end 6 [${b}]. After the pop, that element is no longer part of the skip branch.`,
          },
          task: {
            type: "trace",
            code: `int[] items = {${a}, ${b}, ${c}};
List<Integer> path = new ArrayList<>();
int total = 0;

void go(int i) {
    if (i == items.length) {
        total++;
        return;
    }
    path.add(items[i]);
    go(i + 1);
    path.removeLast();
    go(i + 1);
}

void main() {
    go(0);
}`,
            checkpoints: [
              { line: 7, visit: 2, variables: ["path", "total"] },
              { line: 7, visit: 4, variables: ["path", "total"] },
              { line: 7, visit: 6, variables: ["path", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-combination-permutation-1-undo-trace",
      prompt: {
        id: fill.id + " Tulis list seperti [1, 2].",
        en: fill.en + " Write lists like [1, 2].",
      },
      ...varying(
        [4, 6, 7],
        (int) => {
          const a = int(1, 9);
          const b = a + int(1, 5);
          return [a, b, b + int(1, 5)];
        },
        ([a, b, c]) => ({
          explanation: {
            id: `Tiap pemanggilan punya \`start\` dan \`i\` sendiri. Pop kedua terjadi di pemanggilan dengan \`start\` 1. Pop ketiga terjadi di pemanggilan pertama, setelah semua pasangan berawalan ${a} selesai. Pop keempat ada di pemanggilan dengan \`start\` 2, dan ${b} masih ada di \`path\`.`,
            en: `Every call has its own \`start\` and \`i\`. The second pop happens in the call with \`start\` 1. The third pop happens in the first call, after all pairs beginning with ${a} are done. The fourth is in the call with \`start\` 2, and ${b} is still in \`path\`.`,
          },
          task: {
            type: "trace",
            code: `int[] items = {${a}, ${b}, ${c}};
List<Integer> path = new ArrayList<>();

void go(int start) {
    if (path.size() == 2) {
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
              { line: 11, visit: 2, variables: ["start", "i", "path"] },
              { line: 11, visit: 3, variables: ["start", "i", "path"] },
              { line: 11, visit: 4, variables: ["start", "i", "path"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-combination-permutation-1-call-count",
      prompt: {
        id: "Kedua method menjelajahi semua subset dari 5 elemen. Hitung berapa kali masing-masing dipanggil, termasuk pemanggilan pertama.",
        en: "Both methods walk through all subsets of 5 elements. Count how often each one is called, including the first call.",
      },
      code: `void byStart(int start) {
    for (int i = start; i < 5; i++) {
        byStart(i + 1);
    }
}

void takeOrSkip(int i) {
    if (i == 5) {
        return;
    }
    takeOrSkip(i + 1);
    takeOrSkip(i + 1);
}

void main() {
    byStart(0);
    takeOrSkip(0);
}`,
      choices: [
        {
          prompt: { id: "`byStart`", en: "`byStart`" },
          options: [
            { id: "5", en: "5" },
            { id: "32", en: "32" },
            { id: "63", en: "63" },
          ],
        },
        {
          prompt: { id: "`takeOrSkip`", en: "`takeOrSkip`" },
          options: [
            { id: "63", en: "63" },
            { id: "32", en: "32" },
            { id: "62", en: "62" },
          ],
        },
      ],
      explanation: {
        id: "Di `byStart`, setiap pemanggilan sudah mewakili satu subset, jadi ada 2^5 = 32 pemanggilan. Di `takeOrSkip`, hanya ujung pohon yang mewakili subset. Ditambah simpul di atasnya, jumlahnya 2^6 - 1 = 63.",
        en: "In `byStart` every call already stands for one subset, so there are 2^5 = 32 calls. In `takeOrSkip` only the ends of the tree stand for subsets. With the nodes above them there are 2^6 - 1 = 63.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-combination-permutation-1-required-item",
      prompt: { id: "Urutan pemilihan tidak penting.", en: "The order of picking does not matter." },
      choices: [
        {
          prompt: {
            id: "Ada 4 topping. Banyaknya subset yang pasti memuat keju",
            en: "There are 4 toppings. Number of subsets that do contain cheese",
          },
          options: [
            { id: "15", en: "15" },
            { id: "4", en: "4" },
            { id: "8", en: "8" },
          ],
        },
        {
          prompt: { id: "Banyaknya cara memilih 6 dari 8 buku", en: "Number of ways to pick 6 out of 8 books" },
          options: [
            { id: "28", en: "28" },
            { id: "20160", en: "20160" },
            { id: "48", en: "48" },
          ],
        },
      ],
      explanation: {
        id: "Keju sudah pasti diambil, jadi yang diputuskan tinggal 3 topping lain: 2^3 = 8. Memilih 6 buku yang diambil sama dengan memilih 2 buku yang ditinggal, yaitu 8 × 7 / 2 = 28.",
        en: "Cheese is taken for sure, so only the other 3 toppings are left to decide: 2^3 = 8. Picking the 6 books to take is the same as picking the 2 books to leave, which is 8 × 7 / 2 = 28.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-combination-permutation-1-subset-sums",
      prompt: {
        id: "`subsetSums(int[] nums)` harus mengembalikan `List<Integer>` berisi total dari setiap subset (dipilih per posisi), diurutkan menaik. Total yang sama ditulis sebanyak kemunculannya. Subset kosong totalnya 0. Angka boleh negatif, dan input boleh kosong. `Collections.sort(list)` mengurutkan list. Kamu boleh menambah method bantu.",
        en: "`subsetSums(int[] nums)` must return the `List<Integer>` with the total of every subset (picked by position), sorted ascending. A total that occurs more than once is listed that often. The empty subset has total 0. Numbers may be negative, and the input may be empty. `Collections.sort(list)` sorts a list. You may add helper methods.",
      },
      starter: `List<Integer> subsetSums(int[] nums) {
    return new ArrayList<>();
}`,
      solution: `List<Integer> subsetSums(int[] nums) {
    List<Integer> result = new ArrayList<>();
    go(nums, 0, 0, result);
    Collections.sort(result);
    return result;
}

void go(int[] nums, int i, int total, List<Integer> result) {
    if (i == nums.length) {
        result.add(total);
        return;
    }
    go(nums, i + 1, total + nums[i], result);
    go(nums, i + 1, total, result);
}`,
      explanation: {
        id: "Putuskan ambil atau lewati untuk tiap angka sambil membawa totalnya, lalu simpan total itu di ujung pohon. Semua `2^n` subset tercatat, termasuk yang kosong. Urutkan sekali di akhir.",
        en: "Decide take or skip for each number while carrying the total, and store the total at the end of the tree. All `2^n` subsets are recorded, including the empty one. Sort once at the end.",
      },
      task: {
        type: "code",
        tests: [
          { call: "subsetSums(new int[]{1, 2})", expected: "List.of(0, 1, 2, 3)" },
          { call: "subsetSums(new int[]{4, 1, 6})", expected: "List.of(0, 1, 4, 5, 6, 7, 10, 11)" },
          { call: "subsetSums(new int[]{})", expected: "List.of(0)", hidden: true },
          { call: "subsetSums(new int[]{5, 5})", expected: "List.of(0, 5, 5, 10)", hidden: true },
          { call: "subsetSums(new int[]{-3, 2})", expected: "List.of(-3, -1, 0, 2)", hidden: true },
          { call: "subsetSums(new int[]{10, 2, 30})", expected: "List.of(0, 2, 10, 12, 30, 32, 40, 42)", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-combination-permutation-1-team-bug",
      prompt: {
        id: "`teams(String letters, int k)` harus mengembalikan `List<String>` berisi semua tim berukuran `k` dari huruf-huruf `letters` (semuanya berbeda), tiap tim sekali. Huruf dalam tim mengikuti urutan di `letters`, dan tim diurutkan menurut posisi huruf pertamanya, lalu berikutnya. `k` ≥ 0. Untuk `k` = 0 hasilnya berisi satu string kosong, dan kalau `k` lebih besar dari panjang `letters` hasilnya kosong. Huruf-hurufnya paling banyak 8. Cari dan perbaiki bug-nya.",
        en: "`teams(String letters, int k)` must return the `List<String>` with every team of size `k` from the letters of `letters` (all different), each team once. Letters in a team follow their order in `letters`, and teams are ordered by the position of their first letter, then the next. `k` ≥ 0. For `k` = 0 the result holds one empty string, and if `k` is larger than the length of `letters` it is empty. There are at most 8 letters. Find and fix the bug.",
      },
      starter: `List<String> teams(String letters, int k) {
    List<String> result = new ArrayList<>();
    go(letters, k, 0, "", result);
    return result;
}

void go(String letters, int k, int start, String text, List<String> result) {
    if (text.length() == k) {
        result.add(text);
        return;
    }
    for (int i = start; i < letters.length(); i++) {
        go(letters, k, start + 1, text + letters.charAt(i), result);
    }
}`,
      solution: `List<String> teams(String letters, int k) {
    List<String> result = new ArrayList<>();
    go(letters, k, 0, "", result);
    return result;
}

void go(String letters, int k, int start, String text, List<String> result) {
    if (text.length() == k) {
        result.add(text);
        return;
    }
    for (int i = start; i < letters.length(); i++) {
        go(letters, k, i + 1, text + letters.charAt(i), result);
    }
}`,
      explanation: {
        id: "Pemanggilan berikutnya harus mulai setelah huruf yang baru dipilih, yaitu `i + 1`. Dengan `start + 1`, posisi yang sudah lewat bisa dipilih lagi, sehingga muncul huruf kembar dan tim ganda.",
        en: "The next call must start after the letter just picked, which is `i + 1`. With `start + 1`, positions already passed can be picked again, so repeated letters and repeated teams appear.",
      },
      task: {
        type: "code",
        tests: [
          { call: "teams(\"abc\", 2)", expected: "List.of(\"ab\", \"ac\", \"bc\")" },
          { call: "teams(\"wxyz\", 2)", expected: "List.of(\"wx\", \"wy\", \"wz\", \"xy\", \"xz\", \"yz\")" },
          { call: "teams(\"abcd\", 3)", expected: "List.of(\"abc\", \"abd\", \"acd\", \"bcd\")", hidden: true },
          { call: "teams(\"ab\", 0)", expected: "List.of(\"\")", hidden: true },
          { call: "teams(\"ab\", 3)", expected: "List.of()", hidden: true },
          { call: "teams(\"\", 0)", expected: "List.of(\"\")", hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "memoization-1" };

const questions: Question[] = [
  {
    ...base,
    id: "java-memoization-1-compute-once",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "`compute` hanya dicetak saat hasil n belum ada di `memo`, yaitu untuk 6, 5, 4, 3, dan 2. Pencetakan terjadi sebelum panggilan rekursif, jadi urutannya dari 6 turun ke 2. Panggilan `fib(6)` kedua langsung mengambil hasil tersimpan.",
      en: "`compute` is printed only when the result for n is not in `memo` yet, which is for 6, 5, 4, 3 and 2. The print runs before the recursive calls, so the order goes from 6 down to 2. The second `fib(6)` takes the stored result right away.",
    },
    task: {
      type: "output",
      code: `HashMap<Integer, Integer> memo = new HashMap<>();

int fib(int n) {
    if (n < 2) return n;
    if (memo.containsKey(n)) return memo.get(n);
    IO.println("compute " + n);
    int value = fib(n - 1) + fib(n - 2);
    memo.put(n, value);
    return value;
}

void main() {
    IO.println(fib(6));
    IO.println(fib(6));
}`,
    },
  },
  {
    ...base,
    id: "java-memoization-1-zero-result",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `int work = 0;
HashMap<Integer, Integer> memo = new HashMap<>();

int parity(int n) {
    if (memo.getOrDefault(n, 0) != 0) return memo.get(n);
    work++;
    memo.put(n, n % 2);
    return n % 2;
}

void main() {
    parity(8);
    parity(8);
    parity(8);
    parity(9);
    parity(9);
    IO.println(work);
}`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "Hasil `parity(8)` adalah 0, sama dengan nilai default yang dipakai sebagai tanda \"belum ada\". Jadi 8 dihitung tiga kali, sedangkan 9 dihitung sekali. Periksa dengan `memo.containsKey(n)`.",
      en: "The result of `parity(8)` is 0, the same as the default used to mean \"not stored\". So 8 is computed three times while 9 is computed once. Check with `memo.containsKey(n)`.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "java-memoization-1-tiles",
    prompt: {
      id: "Sebuah baris sepanjang n diisi penuh dengan ubin sepanjang 1 atau 3. waysToFill(n) harus mengembalikan banyaknya susunan berbeda (urutan penting) sebagai long, dengan 0 ≤ n ≤ 60. Untuk n = 0 hasilnya 1. Waktunya harus O(n). Kode ini benar untuk n kecil tetapi terlalu lambat untuk n besar.",
      en: "A row of length n is filled completely with tiles of length 1 or 3. waysToFill(n) must return the number of different arrangements (order matters) as a long, with 0 ≤ n ≤ 60. For n = 0 the result is 1. It must run in O(n). This code is correct for small n but too slow for large n.",
    },
    starter: `long waysToFill(int n) {
    if (n < 0) return 0;
    if (n == 0) return 1;
    return waysToFill(n - 1) + waysToFill(n - 3);
}`,
    solution: `long waysToFill(int n) {
    long[] memo = new long[n + 1];
    return fill(n, memo);
}

long fill(int left, long[] memo) {
    if (left < 0) return 0;
    if (left == 0) return 1;
    if (memo[left] == 0) memo[left] = fill(left - 1, memo) + fill(left - 3, memo);
    return memo[left];
}`,
    explanation: {
      id: "Ubin pertama panjangnya 1 atau 3, lalu sisanya adalah soal yang sama dengan panjang lebih kecil. Simpan hasil tiap panjang. Di sini 0 aman sebagai tanda \"belum dihitung\", karena setiap panjang punya minimal satu susunan. Pakai `long`, karena hasil untuk n = 60 melebihi batas `int`.",
      en: "The first tile has length 1 or 3, and the rest is the same problem with a shorter length. Store the result of each length. Here 0 is a safe mark for \"not computed\", because every length has at least one arrangement. Use `long`, because the result for n = 60 is beyond the `int` limit.",
    },
    task: {
      type: "code",
      tests: [
        { call: "waysToFill(4)", expected: "3" },
        { call: "waysToFill(6)", expected: "6" },
        { call: "waysToFill(0)", expected: "1", hidden: true },
        { call: "waysToFill(2)", expected: "1", hidden: true },
        { call: "waysToFill(60) > 2147483647L", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-memoization-1-hits",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Hasil disimpan dari n terkecil ke terbesar: 2, 3, 4, 5, 6, 7. `go(2)` diminta lagi oleh `go(4)`, `go(3)` oleh `go(5)`, dan seterusnya, sehingga `hits` naik saat itu. Kasus dasar tidak dihitung sebagai hit.",
      en: "Results are stored from the smallest n upward: 2, 3, 4, 5, 6, 7. `go(2)` is asked again by `go(4)`, `go(3)` by `go(5)`, and so on, and that is when `hits` goes up. Base cases do not count as hits.",
    },
    task: {
      type: "trace",
      code: `HashMap<Integer, Integer> memo = new HashMap<>();
int hits = 0;

int go(int n) {
    if (n <= 1) return 1;
    if (memo.containsKey(n)) {
        hits++;
        return memo.get(n);
    }
    int value = go(n - 1) + go(n - 2);
    memo.put(n, value);
    return value;
}

void main() {
    int result = go(7);
}`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["n", "value", "hits"] },
        { line: 11, visit: 3, variables: ["n", "value", "hits"] },
        { line: 11, visit: 6, variables: ["n", "value", "hits"] },
      ],
    },
  },
  {
    ...base,
    id: "java-memoization-1-call-count",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "`go(k - 1, done)` lebih dulu menghitung semua nilai kecil, sehingga `go(k - 2, done)` langsung berhenti setelah satu `println`. Setiap tambahan 1 pada n menambah dua panggilan. Totalnya 2n - 1, linear, bukan eksponensial.",
      en: "`go(k - 1, done)` runs first and computes all the smaller values, so `go(k - 2, done)` stops after one `println`. Each extra 1 in n adds two calls. The total is 2n - 1, linear and not exponential.",
    },
    task: {
      type: "complexity",
      code: `void go(int k, Set<Integer> done) {
    IO.println(k);
    if (k <= 1 || done.contains(k)) return;
    go(k - 1, done);
    go(k - 2, done);
    done.add(k);
}

void work(int n) {
    go(n, new HashSet<>());
}`,
      call: "work(n)",
      n: 8,
      formula: "2n - 1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "java-memoization-1-reach",
    prompt: {
      id: "canReach(target, sizes) harus mengembalikan true jika target bisa dibentuk dengan menjumlahkan angka dari sizes, dan setiap angka boleh dipakai berkali-kali. 0 ≤ target ≤ 300, semua angka di sizes bulat positif, dan sizes boleh kosong. target 0 selalu bisa. Kode ini benar tetapi terlalu lambat: tiap nilai sisa harus dihitung paling banyak sekali.",
      en: "canReach(target, sizes) must return true when target can be made by adding numbers from sizes, and each number may be used many times. 0 ≤ target ≤ 300, all numbers in sizes are positive integers, and sizes may be empty. A target of 0 is always possible. This code is correct but too slow: each remaining value must be computed at most once.",
    },
    starter: `boolean canReach(int target, int[] sizes) {
    if (target == 0) return true;
    for (int size : sizes) {
        if (size <= target && canReach(target - size, sizes)) return true;
    }
    return false;
}`,
    solution: `boolean canReach(int target, int[] sizes) {
    return reach(target, sizes, new HashMap<>());
}

boolean reach(int left, int[] sizes, Map<Integer, Boolean> memo) {
    if (left == 0) return true;
    if (memo.containsKey(left)) return memo.get(left);
    boolean found = false;
    for (int size : sizes) {
        if (size <= left && reach(left - size, sizes, memo)) {
            found = true;
            break;
        }
    }
    memo.put(left, found);
    return found;
}`,
    explanation: {
      id: "Jawaban hanya bergantung pada sisa nilai, jadi sisa itulah key memo. Hasil `false` juga harus disimpan, karena cabang yang gagal adalah yang paling sering diulang. Map baru dibuat di setiap panggilan `canReach`, sehingga hasil untuk `sizes` lain tidak ikut terpakai.",
      en: "The answer depends only on the remaining value, so that value is the memo key. A `false` result must be stored too, because failing branches are the ones repeated most. A new map is made on every call of `canReach`, so results for other `sizes` are never reused.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canReach(7, new int[]{3, 4})", expected: "true" },
        { call: "canReach(5, new int[]{3, 4})", expected: "false" },
        { call: "canReach(0, new int[]{5})", expected: "true", hidden: true },
        { call: "canReach(4, new int[]{})", expected: "false", hidden: true },
        { call: "canReach(200, new int[]{6, 9, 3})", expected: "false", hidden: true },
      ],
    },
  },
];

export const memoization1: LevelContent = {
  lesson: {
    level: "memoization-1",
    sections: [
      {
        title: { id: "Catatan kecil di meja", en: "A note on the desk" },
        body: {
          id: "Seseorang bertanya berapa 37 x 48. Kamu menghitungnya, lalu menulis jawabannya di selembar catatan. Saat pertanyaan yang sama datang lagi, kamu cukup membaca catatan itu.\n\nMemoization adalah kebiasaan yang sama untuk method. Sebelum menghitung, method memeriksa apakah jawaban untuk input ini sudah tersimpan. Jika sudah, ia mengembalikannya. Jika belum, ia menghitung, menyimpan, lalu mengembalikan.\n\nTeknik ini berguna saat dua syarat terpenuhi. Pertama, input yang sama diminta berulang kali. Kedua, hasil method hanya bergantung pada input itu. Jika hasilnya juga bergantung pada hal lain yang berubah, catatan lama bisa salah.\n\nMemoization tidak mengubah jawaban method. Ia hanya menghindari pekerjaan yang sudah pernah dilakukan. Karena itu, tulis dulu versi rekursif yang benar, uji dengan input kecil, baru tambahkan memo.",
          en: "Someone asks what 37 x 48 is. You work it out and write the answer on a note. When the same question comes again, you just read the note.\n\nMemoization is the same habit for methods. Before computing, the method checks whether the answer for this input is already stored. If it is, it returns it. If not, it computes, stores and returns.\n\nThis helps when two conditions hold. First, the same input is asked for again and again. Second, the result depends only on that input. If it also depends on something else that changes, the old note can be wrong.\n\nMemoization does not change what a method answers. It only skips work that was already done. So write a correct recursive version first, test it on small inputs, and only then add the memo.",
        },
      },
      {
        title: { id: "Langkah demi langkah", en: "Step by step" },
        body: {
          id: "Biasanya memo adalah `HashMap` dari input ke hasil. Urutannya: kasus dasar, lihat memo, hitung, simpan.\n\nProgram di bawah menghitung cara menaiki n anak tangga dengan langkah 1 atau 2. Baris 4 adalah kasus dasar. Baris 5 memakai hasil lama. Baris 6 menghitung dan baris 7 menyimpan.\n\nJejaknya untuk `climb(7)`: rekursi turun dulu sampai 1. Hasil tersimpan berurutan untuk 2, 3, 4, 5, 6, lalu 7, bernilai 2, 3, 5, 8, 13, dan 21. Saat cabang kedua meminta nilai yang sudah ada, baris 5 langsung menjawab.",
          en: "The memo is usually a `HashMap` from input to result. The order is: base case, check the memo, compute, store.\n\nThe program below counts the ways to climb n stairs with steps of 1 or 2. Line 4 is the base case. Line 5 reuses an old result. Line 6 computes and line 7 stores.\n\nThe trace for `climb(7)`: the recursion first goes down to 1. Results are then stored for 2, 3, 4, 5, 6 and 7 in that order, with values 2, 3, 5, 8, 13 and 21. When a second branch asks for a value that exists, line 5 answers at once.",
        },
        code: `HashMap<Integer, Long> memo = new HashMap<>();

long climb(int n) {
    if (n <= 1) return 1;
    if (memo.containsKey(n)) return memo.get(n);
    long value = climb(n - 1) + climb(n - 2);
    memo.put(n, value);
    return value;
}

void main() {
    IO.println(climb(7));
    IO.println(climb(60));
}`,
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Memakai nilai biasa sebagai tanda \"belum ada\" salah jika nilai itu bisa menjadi hasil. Contohnya `memo.getOrDefault(n, 0) != 0` saat jawabannya 0. Pakai `containsKey`. Untuk array `long[]`, pilih sentinel yang mustahil, misalnya -1, lalu isi dengan `Arrays.fill(memo, -1)`.\n\nJebakan lain adalah memo sebagai field yang dipakai bersama oleh semua panggilan. Kalau hasil juga bergantung pada argumen lain, catatan dari panggilan lama ikut terpakai. Buat map baru di method pembungkus, lalu kirim sebagai parameter.\n\nKey harus memuat semua yang memengaruhi hasil. Jika method bergantung pada baris dan kolom, pakai array 2 dimensi atau key `r + \",\" + c`.",
          en: "Using an ordinary value to mean \"not stored\" is wrong when that value can be a result. An example is `memo.getOrDefault(n, 0) != 0` when the answer is 0. Use `containsKey`. For a `long[]` array, pick an impossible sentinel such as -1 and fill it with `Arrays.fill(memo, -1)`.\n\nAnother trap is a memo kept in a field and shared by all calls. If the result also depends on other arguments, notes from an old call get reused. Create a new map in an outer method and pass it as a parameter.\n\nThe key must include everything that affects the result. If the method depends on a row and a column, use a 2D array or the key `r + \",\" + c`.",
        },
      },
      {
        title: { id: "Berapa biayanya", en: "What it costs" },
        body: {
          id: "Tanpa memo, method tangga di atas tumbuh eksponensial. Dengan memo, tiap n dihitung sekali, sehingga waktunya O(n).\n\nCara memperkirakannya: banyaknya input berbeda dikali pekerjaan untuk satu input. Harganya memori untuk semua hasil tersimpan, ditambah kedalaman rekursi. Rekursi yang terlalu dalam tetap bisa memunculkan `StackOverflowError`.\n\nHasil rekursi sering cepat membesar. `int` berhenti di 2147483647, lalu berputar ke negatif tanpa error. Pakai `long` untuk hitungan yang besar, seperti `climb(60)` di atas.",
          en: "Without a memo, the stair method above grows exponentially. With it, each n is computed once, so the time is O(n).\n\nTo estimate it: the number of different inputs times the work for one input. The price is memory for all stored results, plus the recursion depth. Recursion that is too deep can still raise `StackOverflowError`.\n\nResults of recursion often grow fast. An `int` stops at 2147483647 and then wraps to negative without an error. Use `long` for large counts, such as `climb(60)` above.",
        },
      },
    ],
  },
  questions,
};

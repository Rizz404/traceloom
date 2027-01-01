import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "memoization-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

/** The inputs that split stores, in the order it stores them. */
const stored = (n: number): number[] => {
  const order: number[] = [];
  const go = (k: number) => {
    if (k < 2 || order.includes(k)) return;
    go(Math.floor(k / 2));
    go(Math.floor(k / 3));
    order.push(k);
  };
  go(n);
  return order;
};
const chainSum = (n: number): number => (n === 1 ? 1 : n + chainSum(n % 2 === 0 ? n / 2 : n - 1));
const chainLength = (n: number): number => (n === 1 ? 0 : 1 + chainLength(n % 2 === 0 ? n / 2 : n - 1));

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
  {
    ...base,
    id: "java-memoization-1-halving",
    prompt: predict,
    ...varying(
      24,
      (int) => int(12, 40),
      (n) => {
        const order = stored(n);
        return {
          explanation: {
            id: `Sebuah baris baru dicetak setelah hasilnya disimpan, jadi input dicetak setelah input yang dibutuhkannya: ${order.join(", ")}. ${Math.floor(n / 6)} dibutuhkan oleh ${Math.floor(n / 2)} dan oleh ${Math.floor(n / 3)}, tetapi dihitung sekali. Hanya ${order.length} input yang disimpan, bukan semua angka dari 2 sampai ${n}.`,
            en: `A line is printed only after its result is stored, so an input appears after the inputs it needs: ${order.join(", ")}. ${Math.floor(n / 6)} is needed by ${Math.floor(n / 2)} and by ${Math.floor(n / 3)}, but it is computed once. Only ${order.length} inputs are stored, not every number from 2 to ${n}.`,
          },
          task: {
            type: "output",
            code: `HashMap<Integer, Integer> memo = new HashMap<>();

int split(int n) {
    if (n < 2) return 1;
    if (memo.containsKey(n)) return memo.get(n);
    int value = split(n / 2) + split(n / 3);
    memo.put(n, value);
    IO.println(n + " " + value);
    return value;
}

void main() {
    split(${n});
    IO.println("stored " + memo.size());
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-memoization-1-local-memo",
    prompt: {
      id: "work menghitung berapa kali fib benar-benar melakukan penjumlahan. Jawab dua hal tentang program ini.",
      en: "work counts how many times fib really does the addition. Answer two things about this program.",
    },
    code: `int work = 0;

int fib(int n) {
    HashMap<Integer, Integer> memo = new HashMap<>();
    if (n < 2) return n;
    if (memo.containsKey(n)) return memo.get(n);
    work++;
    int value = fib(n - 1) + fib(n - 2);
    memo.put(n, value);
    return value;
}

void main() {
    fib(7);
    IO.println(work);
}`,
    choices: [
      { prompt: { id: "Output program ini", en: "Output of this program" }, options: options("20", "6", "7") },
      {
        prompt: {
          id: "Output jika deklarasi memo dipindahkan ke luar fib",
          en: "Output if the declaration of memo moves outside fib",
        },
        options: options("20", "7", "6"),
      },
    ],
    explanation: {
      id: "Map yang dibuat di dalam `fib` selalu baru dan kosong, jadi tidak ada hasil yang dipakai ulang. Penjumlahan terjadi 20 kali, sama seperti tanpa memo. Dengan satu map di luar, n = 7 sampai 2 masing-masing dihitung sekali, yaitu 6 kali.",
      en: "A map created inside `fib` is always new and empty, so no result is reused. The addition happens 20 times, the same as without a memo. With one map outside, n = 7 down to 2 are each computed once, so 6 times.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "java-memoization-1-shared-chain",
    prompt: {
      id: "Tiga panggilan di main memakai memo yang sama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Three calls in main use the same memo. Fill in the variables right after the given line has run.",
    },
    ...varying(
      13,
      (int) => int(5, 40),
      (k) => {
        const first = chainSum(2 * k);
        return {
          explanation: {
            id: `\`go(${2 * k})\` belum punya catatan, jadi seluruh rantainya dihitung: hasilnya ${first} dengan ${chainLength(2 * k)} hitungan. \`go(${2 * k + 1})\` hanya menghitung dirinya sendiri, karena ${2 * k} sudah tersimpan: ${2 * k + 1} + ${first}. \`go(${4 * k + 2})\` juga hanya satu hitungan baru, karena ${2 * k + 1} sudah tersimpan.`,
            en: `\`go(${2 * k})\` has no notes yet, so its whole chain is computed: the result is ${first} with ${chainLength(2 * k)} computations. \`go(${2 * k + 1})\` computes only itself, because ${2 * k} is stored: ${2 * k + 1} + ${first}. \`go(${4 * k + 2})\` is also just one new computation, because ${2 * k + 1} is stored.`,
          },
          task: {
            type: "trace",
            code: `HashMap<Integer, Integer> memo = new HashMap<>();
int computed = 0;

int go(int n) {
    if (n == 1) return 1;
    if (memo.containsKey(n)) return memo.get(n);
    computed++;
    int value = n + go(n % 2 == 0 ? n / 2 : n - 1);
    memo.put(n, value);
    return value;
}

void main() {
    int first = go(${2 * k});
    IO.println(first);
    int second = go(${2 * k + 1});
    IO.println(second);
    int third = go(${4 * k + 2});
    IO.println(third);
}`,
            checkpoints: [
              { line: 15, visit: 1, variables: ["first", "computed"] },
              { line: 17, visit: 1, variables: ["second", "computed"] },
              { line: 19, visit: 1, variables: ["third", "computed"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-memoization-1-missing-key-part",
    prompt: {
      id: "best mengembalikan bayaran terbesar mulai hari day. Kamu hanya boleh bekerja jika rested true, yaitu kemarin libur. Program ini salah karena key memo-nya.",
      en: "best returns the largest pay from day on. You may work only when rested is true, which means you took yesterday off. This program is wrong because of its memo key.",
    },
    code: `int[] pay = {6, 11, 2, 9};
HashMap<String, Integer> memo = new HashMap<>();

int best(int day, boolean rested) {
    if (day == pay.length) return 0;
    String key = String.valueOf(day);
    if (memo.containsKey(key)) return memo.get(key);
    int value = best(day + 1, true);
    if (rested) value = Math.max(value, pay[day] + best(day + 1, false));
    memo.put(key, value);
    return value;
}

void main() {
    IO.println(best(0, true));
}`,
    choices: [
      {
        prompt: { id: "Key mana yang benar?", en: "Which key is right?" },
        options: options('day + "," + pay[day]', 'day + "," + rested', "String.valueOf(rested)", "String.valueOf(pay[day])"),
      },
      {
        prompt: { id: "Kenapa array pay tidak perlu ada di key?", en: "Why does the array pay not have to be in the key?" },
        options: [
          { id: "Array tidak pernah memengaruhi hasil method", en: "An array never affects the result of a method" },
          { id: "HashMap sudah mengingat isi pay sendiri", en: "The HashMap already remembers what is in pay" },
          { id: "pay tidak pernah berubah selama pemanggilan", en: "pay never changes during the calls" },
        ],
      },
    ],
    explanation: {
      id: "Hasil bergantung pada `day` dan `rested`, jadi keduanya harus ada di key. Dengan key `day` saja, panggilan dengan `rested` false mengambil jawaban milik `rested` true, dan program mencetak 28, bukan 20. `pay[day]` tidak membantu, karena ditentukan oleh `day`. `pay` sama di semua panggilan.",
      en: "The result depends on `day` and `rested`, so both must be in the key. With only `day`, a call with `rested` false takes the answer that belongs to `rested` true, and the program prints 28 instead of 20. `pay[day]` does not help, because `day` already decides it. `pay` is the same in every call.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "java-memoization-1-stale-note",
    prompt: predict,
    ...varying(
      [2, 8, 4, 1],
      (int) => [int(2, 5), int(6, 9), int(2, 4), int(1, 2)],
      ([a, b, m, k]) => ({
        explanation: {
          id: `Baris output pertama adalah ${m} x ${a} = ${a * m}. \`step\` lalu menjadi ${b}, tetapi \`total(${m})\` mengambil catatan lama, jadi tetap ${a * m}. \`total(${m + k})\` menghitung hanya bagian di atas ${m} dengan \`step\` baru: ${a * m} + ${k} x ${b} = ${a * m + b * k}. Hasil method ini bergantung pada \`step\`, bukan hanya pada \`n\`.`,
          en: `The first output line is ${m} x ${a} = ${a * m}. \`step\` then becomes ${b}, but \`total(${m})\` takes the old note, so it is still ${a * m}. \`total(${m + k})\` computes only the part above ${m} with the new \`step\`: ${a * m} + ${k} x ${b} = ${a * m + b * k}. The result of this method depends on \`step\`, not only on \`n\`.`,
        },
        task: {
          type: "output",
          code: `int step = ${a};
HashMap<Integer, Integer> memo = new HashMap<>();

int total(int n) {
    if (n == 0) return 0;
    if (memo.containsKey(n)) return memo.get(n);
    int value = total(n - 1) + step;
    memo.put(n, value);
    return value;
}

void main() {
    IO.println(total(${m}));
    step = ${b};
    IO.println(total(${m}));
    IO.println(total(${m + k}));
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-memoization-1-two-keys-cost",
    prompt: {
      id: "work(n) menjalankan go pada n baris dan beberapa kolom. Hitung hanya pemanggilan IO.println(), yaitu satu per pemanggilan go. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya terhadap n?",
      en: "work(n) runs go on n rows and a few columns. Count only the IO.println() calls, one per call of go. How many are there for the n in the call, what is the formula, and how does it grow with n?",
    },
    ...varying(
      [2, 9],
      (int) => [int(2, 5), int(5, 12)],
      ([m, n]) => ({
        explanation: {
          id: `Jumlah kolom selalu ${m}, jadi pasangan (r, c) yang dihitung hanya ${m} x n. Setiap pasangan memanggil \`go\` dua kali, ditambah satu panggilan pertama: ${2 * m}n + 1. Dua parameter tidak otomatis berarti kuadratik, karena hanya satu yang tumbuh bersama n.`,
          en: `The number of columns is always ${m}, so only ${m} x n pairs (r, c) are computed. Each pair calls \`go\` twice, plus one first call: ${2 * m}n + 1. Two parameters do not automatically mean quadratic, because only one of them grows with n.`,
        },
        task: {
          type: "complexity",
          code: `int go(int r, int c, Map<String, Integer> memo) {
    IO.println(r + " " + c);
    if (r == 0 || c == 0) return 1;
    String key = r + "," + c;
    if (memo.containsKey(key)) return memo.get(key);
    int value = go(r - 1, c, memo) + go(r, c - 1, memo);
    memo.put(key, value);
    return value;
}

void work(int n) {
    go(n, ${m}, new HashMap<>());
}`,
          call: "work(n)",
          n,
          formula: `${2 * m}*n+1`,
          growth: "linear",
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-memoization-1-loop-per-input",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once. How many are there for the n in the call, what is the formula, and how does it grow?",
    },
    ...varying(
      8,
      (int) => int(6, 26),
      (n) => ({
        explanation: {
          id: `Setiap k dari 1 sampai ${n} dihitung sekali, tetapi satu hitungan menjalankan loop sebanyak k putaran. Jumlahnya 1 + 2 + ... + n = n(n + 1) / 2, yaitu ${(n * (n + 1)) / 2}. Memo tidak membuat semuanya O(n): kalikan banyaknya input dengan pekerjaan per input.`,
          en: `Every k from 1 to ${n} is computed once, but one computation runs a loop of k rounds. The total is 1 + 2 + ... + n = n(n + 1) / 2, which is ${(n * (n + 1)) / 2}. A memo does not make everything O(n): multiply the number of inputs by the work per input.`,
        },
        task: {
          type: "complexity",
          code: `long go(int k, Map<Integer, Long> memo) {
    if (memo.containsKey(k)) return memo.get(k);
    long total = 1;
    for (int j = 0; j < k; j++) {
        IO.println(k + " " + j);
        total += go(j, memo);
    }
    memo.put(k, total);
    return total;
}

void work(int n) {
    go(n, new HashMap<>());
}`,
          call: "work(n)",
          n,
          formula: "n*(n+1)/2",
          growth: "quadratic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-memoization-1-count-routes",
    prompt: {
      id: "graph[u] berisi node yang bisa dicapai langsung dari node u. Edge selalu dari nomor kecil ke nomor besar, jadi tidak ada cycle. Ada 1 sampai 41 node, dan goal adalah salah satunya. Tulis countPaths(graph, goal) yang mengembalikan banyaknya jalur berbeda dari node 0 ke goal. Jika goal adalah 0, hasilnya 1. Jika goal tidak bisa dicapai, hasilnya 0. Hasilnya selalu muat di int. Setiap node harus dihitung paling banyak sekali.",
      en: "graph[u] holds the nodes you can reach directly from node u. Edges always go from a smaller number to a larger one, so there is no cycle. There are 1 to 41 nodes, and goal is one of them. Write countPaths(graph, goal), which returns the number of different paths from node 0 to goal. If goal is 0, the result is 1. If goal cannot be reached, the result is 0. The result always fits in an int. Every node must be computed at most once.",
    },
    starter: `int countPaths(int[][] graph, int goal) {
    return 0;
}`,
    solution: `int countPaths(int[][] graph, int goal) {
    return count(0, graph, goal, new HashMap<>());
}

int count(int u, int[][] graph, int goal, Map<Integer, Integer> memo) {
    if (u == goal) return 1;
    if (memo.containsKey(u)) return memo.get(u);
    int total = 0;
    for (int v : graph[u]) total += count(v, graph, goal, memo);
    memo.put(u, total);
    return total;
}`,
    explanation: {
      id: "Banyaknya jalur dari `u` ke `goal` adalah jumlah jalur dari setiap node tujuan `u`. Hasil itu hanya bergantung pada `u`, jadi `u` menjadi key. Jangan pakai `seen` seperti DFS biasa: node yang dicapai lagi tetap menyumbang semua jalurnya. Node buntu punya 0 jalur, dan 0 juga harus disimpan, jadi periksa dengan `containsKey`.",
      en: "The number of paths from `u` to `goal` is the sum over every node `u` leads to. That result depends only on `u`, so `u` is the key. Do not use `seen` as in a plain DFS: a node reached again still adds all its paths. A dead end has 0 paths, and 0 must be stored too, so check with `containsKey`.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countPaths(new int[][]{{1, 2}, {3}, {3}, {}}, 3)", expected: "2" },
        { call: "countPaths(new int[][]{{1, 2, 3}, {2, 3}, {3}, {}}, 3)", expected: "4" },
        { call: "countPaths(new int[][]{{}}, 0)", expected: "1", hidden: true },
        { call: "countPaths(new int[][]{{1}, {}, {3}, {}}, 3)", expected: "0", hidden: true },
        { call: "countPaths(new int[][]{{1, 2}, {2, 3}, {3}, {}}, 2)", expected: "2", hidden: true },
        {
          call: "countPaths(IntStream.range(0, 40).mapToObj(i -> IntStream.rangeClosed(i + 1, i + 2).filter(v -> v < 40).toArray()).toArray(int[][]::new), 39)",
          expected: "102334155",
          hidden: true,
        },
        {
          call: "countPaths(IntStream.range(0, 41).mapToObj(i -> i == 0 ? new int[]{1, 2, 40} : IntStream.rangeClosed(i + 1, i + 2).filter(v -> v < 40).toArray()).toArray(int[][]::new), 40)",
          expected: "1",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "java-memoization-1-shared-memo-bug",
    prompt: {
      id: "fewestCoins(amount, coins) harus mengembalikan banyaknya koin paling sedikit untuk membentuk amount, atau -1 jika tidak bisa. Setiap koin boleh dipakai berkali-kali. 0 ≤ amount ≤ 300, coins berisi paling banyak 5 angka bulat positif, dan boleh kosong. amount 0 butuh 0 koin. Dalam satu pemanggilan, tiap sisa nilai dihitung paling banyak sekali. Kode ini salah jika dipanggil lebih dari sekali. Perbaiki.",
      en: "fewestCoins(amount, coins) must return the smallest number of coins that make amount, or -1 if that is impossible. Each coin may be used many times. 0 ≤ amount ≤ 300, coins holds at most 5 positive integers and may be empty. An amount of 0 needs 0 coins. Within one call, each remaining value is computed at most once. This code is wrong when it is called more than once. Fix it.",
    },
    starter: `Map<Integer, Integer> memo = new HashMap<>();

int fewestCoins(int amount, int[] coins) {
    if (amount == 0) return 0;
    if (memo.containsKey(amount)) return memo.get(amount);
    int best = -1;
    for (int coin : coins) {
        if (coin > amount) continue;
        int rest = fewestCoins(amount - coin, coins);
        if (rest != -1 && (best == -1 || rest + 1 < best)) best = rest + 1;
    }
    memo.put(amount, best);
    return best;
}`,
    solution: `int fewestCoins(int amount, int[] coins) {
    return count(amount, coins, new HashMap<>());
}

int count(int left, int[] coins, Map<Integer, Integer> memo) {
    if (left == 0) return 0;
    if (memo.containsKey(left)) return memo.get(left);
    int best = -1;
    for (int coin : coins) {
        if (coin > left) continue;
        int rest = count(left - coin, coins, memo);
        if (rest != -1 && (best == -1 || rest + 1 < best)) best = rest + 1;
    }
    memo.put(left, best);
    return best;
}`,
    explanation: {
      id: "Hasil bergantung pada sisa nilai dan pada `coins`. Map di field dipakai bersama oleh semua pemanggilan, padahal key-nya hanya sisa nilai. Buat map baru di setiap pemanggilan `fewestCoins`, lalu kirim sebagai parameter ke method rekursif.",
      en: "The result depends on the remaining value and on `coins`. The map in the field is shared by all calls, while its key is only the remaining value. Create a new map on every call of `fewestCoins` and pass it as a parameter to the recursive method.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestCoins(12, new int[]{7, 6, 1})", expected: "2" },
        { call: "List.of(fewestCoins(9, new int[]{1}), fewestCoins(9, new int[]{3}))", expected: "List.of(9, 3)" },
        { call: "fewestCoins(9, new int[]{5, 7})", expected: "-1", hidden: true },
        { call: "List.of(fewestCoins(0, new int[]{}), fewestCoins(3, new int[]{}))", expected: "List.of(0, -1)", hidden: true },
        { call: "List.of(fewestCoins(14, new int[]{1, 7}), fewestCoins(14, new int[]{1, 4}))", expected: "List.of(2, 5)", hidden: true },
        { call: "fewestCoins(300, new int[]{1, 2})", expected: "150", hidden: true },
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

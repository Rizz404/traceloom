import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dynamic-programming-3" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

const questions: Question[] = [
  {
    ...base,
    id: "java-dynamic-programming-3-knapsack-trace",
    prompt: {
      id: "Setiap barang hanya boleh diambil sekali. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1, 2].",
      en: "Each item may be taken only once. Fill in the variables right after the given line has run. Write arrays like [0, 1, 2].",
    },
    explanation: {
      id: "`cap` berjalan turun, sehingga `best[cap - weights[i]]` masih nilai sebelum barang ini dipakai. Barang pertama mengisi 6 mulai kapasitas 2. Barang kedua mengubah kapasitas 5 menjadi 6 + 7 = 13, dan kapasitas 3 menjadi 7.",
      en: "`cap` goes downward, so `best[cap - weights[i]]` still holds the value from before this item. The first item fills 6 from capacity 2 up. The second item turns capacity 5 into 6 + 7 = 13, and capacity 3 into 7.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[] weights = {2, 3};
    int[] values = {6, 7};
    int[] best = new int[6];
    for (int i = 0; i < 2; i++) {
        for (int cap = 5; cap >= weights[i]; cap--) {
            best[cap] = Math.max(best[cap], best[cap - weights[i]] + values[i]);
        }
    }
}`,
      checkpoints: [
        { line: 7, visit: 4, variables: ["cap", "best"] },
        { line: 7, visit: 5, variables: ["cap", "best"] },
        { line: 7, visit: 7, variables: ["cap", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-direction",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Saat `cap` naik, `up[3]` yang baru diisi dipakai lagi oleh `up[6]`, jadi satu barang terambil dua kali. Saat `cap` turun, `down[cap - 3]` masih nilai lama, jadi barang hanya terambil sekali.",
      en: "When `cap` goes up, the freshly filled `up[3]` is used again by `up[6]`, so one item is taken twice. When `cap` goes down, `down[cap - 3]` is still the old value, so the item is taken only once.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[] up = new int[7];
    for (int cap = 3; cap <= 6; cap++) {
        up[cap] = Math.max(up[cap], up[cap - 3] + 5);
    }
    int[] down = new int[7];
    for (int cap = 6; cap >= 3; cap--) {
        down[cap] = Math.max(down[cap], down[cap - 3] + 5);
    }
    IO.println(Arrays.toString(up));
    IO.println(Arrays.toString(down));
}`,
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-common",
    prompt: {
      id: "dp[i][j] adalah panjang common subsequence terpanjang dari i karakter pertama teks A dan j karakter pertama teks B. Subsequence boleh melompati karakter tetapi urutannya tetap.",
      en: "dp[i][j] is the length of the longest common subsequence of the first i characters of text A and the first j characters of text B. A subsequence may skip characters but keeps their order.",
    },
    choices: [
      {
        prompt: { id: "Panjangnya untuk \"planet\" dan \"plant\"", en: "The length for \"planet\" and \"plant\"" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "6", en: "6" },
        ],
      },
      {
        prompt: {
          id: "dp[i][j] saat karakter terakhir keduanya berbeda",
          en: "dp[i][j] when the two last characters differ",
        },
        options: [
          { id: "Math.max(dp[i - 1][j], dp[i][j - 1])", en: "Math.max(dp[i - 1][j], dp[i][j - 1])" },
          { id: "dp[i - 1][j - 1] + 1", en: "dp[i - 1][j - 1] + 1" },
          { id: "0", en: "0" },
        ],
      },
    ],
    explanation: {
      id: "Subsequence terpanjangnya \"plant\": p, l, a, n, lalu t, dengan e di \"planet\" dilompati. Panjangnya 5. Jika karakter terakhir berbeda, salah satunya tidak dipakai, jadi ambil yang terbaik dari dua pilihan itu. Nilai 0 hanya berlaku untuk substring yang harus bersambung.",
      en: "The longest subsequence is \"plant\": p, l, a, n, then t, skipping the e of \"planet\". Its length is 5. When the last characters differ, one of them is unused, so take the better of those two options. A value of 0 applies only to substrings, which must be contiguous.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-fewest-coins",
    prompt: {
      id: "fewestCoins(coins, amount) harus mengembalikan jumlah koin paling sedikit yang totalnya tepat amount, atau -1 jika tidak bisa. Setiap jenis koin boleh dipakai berkali-kali. Ada paling banyak 10 jenis koin dengan nilai dari 1 sampai 1000, coins boleh kosong, dan 0 ≤ amount ≤ 300. Waktunya harus O(amount x jumlah jenis koin).",
      en: "fewestCoins(coins, amount) must return the smallest number of coins that add up to exactly amount, or -1 when impossible. Each coin value may be used many times. There are at most 10 coin values from 1 to 1000, coins may be empty, and 0 ≤ amount ≤ 300. It must run in O(amount x number of coin values).",
    },
    starter: `int fewestCoins(int[] coins, int amount) {
    int[] sorted = coins.clone();
    Arrays.sort(sorted);
    int left = amount;
    int used = 0;
    for (int i = sorted.length - 1; i >= 0; i--) {
        used += left / sorted[i];
        left %= sorted[i];
    }
    return left == 0 ? used : -1;
}`,
    solution: `int fewestCoins(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    for (int total = 1; total <= amount; total++) {
        dp[total] = Integer.MAX_VALUE;
        for (int coin : coins) {
            if (coin <= total && dp[total - coin] != Integer.MAX_VALUE) {
                dp[total] = Math.min(dp[total], dp[total - coin] + 1);
            }
        }
    }
    return dp[amount] == Integer.MAX_VALUE ? -1 : dp[amount];
}`,
    explanation: {
      id: "Cara greedy, yaitu mengambil koin terbesar lebih dulu, bisa salah, misalnya 6 dari 4, 3, 1. `dp[total]` mencoba setiap koin sebagai koin terakhir dan mengambil yang paling hemat. Total yang mustahil bernilai `Integer.MAX_VALUE`. Lewati nilai itu sebelum menambah 1, karena `Integer.MAX_VALUE + 1` berputar menjadi angka negatif.",
      en: "Greedily taking the largest coin first can be wrong, for example 6 from 4, 3, 1. `dp[total]` tries every coin as the last one and keeps the cheapest. An impossible total holds `Integer.MAX_VALUE`. Skip that value before adding 1, because `Integer.MAX_VALUE + 1` wraps to a negative number.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestCoins(new int[]{1, 3, 4}, 6)", expected: "2" },
        { call: "fewestCoins(new int[]{5}, 3)", expected: "-1" },
        { call: "fewestCoins(new int[]{2}, 0)", expected: "0", hidden: true },
        { call: "fewestCoins(new int[]{}, 4)", expected: "-1", hidden: true },
        { call: "fewestCoins(new int[]{7, 10, 1}, 14)", expected: "2", hidden: true },
        { call: "fewestCoins(new int[]{2, 5, 9}, 300)", expected: "35", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-knapsack-cost",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada n barang, dan tiap barang memeriksa 3n kapasitas. Totalnya 3n^2. Biaya knapsack bergantung pada jumlah barang kali kapasitas, dan di sini kapasitas ikut tumbuh bersama n.",
      en: "There are n items and each one checks 3n capacities. The total is 3n^2. Knapsack cost is items times capacity, and here the capacity grows with n.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    int[] best = new int[3 * n + 1];
    for (int item = 0; item < n; item++) {
        for (int cap = 3 * n; cap >= 1; cap--) {
            IO.println(item + " " + cap);
            best[cap] = Math.max(best[cap], best[cap - 1] + 1);
        }
    }
}`,
      call: "work(n)",
      n: 7,
      formula: "3n^2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-increasing",
    version: 2,
    prompt: {
      id: "longestRise(xs) harus mengembalikan panjang subsequence terpanjang yang naik tegas (setiap nilai lebih besar dari sebelumnya). Elemennya tidak perlu bersebelahan. xs boleh kosong dan paling panjang 500. Waktunya harus O(n²) atau lebih baik.",
      en: "longestRise(xs) must return the length of the longest strictly increasing subsequence (each value larger than the one before). The elements need not be adjacent. xs may be empty and has at most 500 elements. It must run in O(n²) or better.",
    },
    starter: `int longestRise(int[] xs) {
    int best = 0;
    int run = 0;
    for (int i = 0; i < xs.length; i++) {
        run = i > 0 && xs[i] > xs[i - 1] ? run + 1 : 1;
        best = Math.max(best, run);
    }
    return best;
}`,
    solution: `int longestRise(int[] xs) {
    int[] dp = new int[xs.length];
    int best = 0;
    for (int i = 0; i < xs.length; i++) {
        dp[i] = 1;
        for (int j = 0; j < i; j++) {
            if (xs[j] < xs[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
        }
        best = Math.max(best, dp[i]);
    }
    return best;
}`,
    explanation: {
      id: "`dp[i]` adalah panjang terbaik yang berakhir di `xs[i]`. Ia melanjutkan yang terbaik dari semua elemen sebelumnya yang lebih kecil. Kode awal hanya menghitung deretan yang bersebelahan. `best` yang mulai dari 0 menangani array kosong.",
      en: "`dp[i]` is the best length ending at `xs[i]`. It extends the best one among all smaller earlier elements. The starting code only counts adjacent runs. A `best` that starts at 0 handles an empty array.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestRise(new int[]{3, 1, 4, 2, 5})", expected: "3" },
        { call: "longestRise(new int[]{5, 4, 3})", expected: "1" },
        { call: "longestRise(new int[]{})", expected: "0", hidden: true },
        { call: "longestRise(new int[]{2, 2, 2})", expected: "1", hidden: true },
        { call: "longestRise(new int[]{-5, -1, -3, 0})", expected: "3", hidden: true },
        { call: "longestRise(new int[]{10, 1, 2, 3})", expected: "3", hidden: true },
        { call: "longestRise(IntStream.range(0, 40).toArray())", expected: "40", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-zero-start",
    prompt: {
      id: "Program ini seharusnya mencetak jumlah koin paling sedikit untuk membentuk 21 dari koin 5 dan 8. Tiap koin boleh dipakai berkali-kali.",
      en: "This program should print the fewest coins that make 21 from coins of 5 and 8. Each coin may be used many times.",
    },
    code: `void main() {
    int[] coins = {5, 8};
    int amount = 21;
    int[] dp = new int[amount + 1];
    for (int total = 1; total <= amount; total++) {
        for (int coin : coins) {
            if (coin <= total) dp[total] = Math.min(dp[total], dp[total - coin] + 1);
        }
    }
    IO.println(dp[amount]);
}`,
    choices: [
      {
        prompt: { id: "Apa yang dicetak?", en: "What does it print?" },
        options: [
          { id: "1", en: "1" },
          { id: "3", en: "3" },
          { id: "0", en: "0" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang benar", en: "The right fix" },
        options: [
          { id: "isi sel 1 sampai amount dengan amount + 1", en: "fill cells 1 to amount with amount + 1" },
          { id: "jalankan total dari amount turun ke 1", en: "run total from amount down to 1" },
          { id: "isi dp[0] dengan 1", en: "set dp[0] to 1" },
        ],
      },
    ],
    explanation: {
      id: "Semua sel mulai dari 0, dan 0 selalu lebih kecil daripada \`dp[total - coin] + 1\`, jadi tidak ada sel yang berubah. Untuk minimum, sel yang belum punya jawaban harus mulai dari nilai besar. \`amount + 1\` cukup besar, karena jawaban yang sah paling banyak memakai amount koin. Setelah diperbaiki hasilnya 3 (8 + 8 + 5).",
      en: "Every cell starts at 0, and 0 is always smaller than \`dp[total - coin] + 1\`, so no cell ever changes. For a minimum, a cell without an answer must start at a large value. \`amount + 1\` is large enough, because a real answer uses at most amount coins. After the fix the result is 3 (8 + 8 + 5).",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-exact-fill",
    prompt: predict,
    ...varying(
      [6, 9],
      (int) => {
        const a = int(2, 9);
        return [a, a + int(1, 9)];
      },
      ([a, b]) => ({
        explanation: {
          id: `\`atMost[c]\` boleh menyisakan ruang kosong, sedangkan \`exact[c]\` hanya untuk berat yang pas c. Tanda -1 berarti mustahil dan tidak boleh disambung. Dengan berat 2 dan 5, hanya 0, 2, 5, dan 7 yang bisa pas. Maka \`exact[8]\` tetap -1 walaupun \`atMost[8]\` bernilai ${a + b}.`,
          en: `\`atMost[c]\` may leave empty space, while \`exact[c]\` is only for a weight of exactly c. The mark -1 means impossible and must not be extended. With weights 2 and 5, only 0, 2, 5 and 7 can be filled exactly. So \`exact[8]\` stays -1 even though \`atMost[8]\` is ${a + b}.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int[][] items = {{2, ${a}}, {5, ${b}}};
    int[] atMost = new int[9];
    int[] exact = {0, -1, -1, -1, -1, -1, -1, -1, -1};
    for (int[] item : items) {
        int w = item[0];
        int v = item[1];
        for (int c = 8; c >= w; c--) {
            atMost[c] = Math.max(atMost[c], atMost[c - w] + v);
            if (exact[c - w] >= 0) exact[c] = Math.max(exact[c], exact[c - w] + v);
        }
    }
    IO.println(Arrays.toString(atMost));
    IO.println(Arrays.toString(exact));
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-dynamic-programming-3-orders",
    prompt: predict,
    ...varying(
      [3, 4, 7],
      (int) => {
        const x = int(2, 3);
        return [x, int(x + 1, 5), int(5, 9)];
      },
      ([x, y, total]) => {
        const combos = [1];
        for (let t = 1; t <= total; t++) combos[t] = 0;
        const orders = [...combos];
        for (const coin of [1, x, y]) for (let t = coin; t <= total; t++) combos[t] += combos[t - coin];
        for (let t = 1; t <= total; t++) for (const coin of [1, x, y]) if (coin <= t) orders[t] += orders[t - coin];
        return {
          explanation: {
            id: `Jika koin ada di loop luar, semua pemakaian satu koin selesai sebelum koin berikutnya, sehingga tiap campuran dihitung sekali: ${combos[total]}. Jika total ada di loop luar, setiap koin boleh jadi koin terakhir, sehingga 1 lalu ${x} dan ${x} lalu 1 dihitung terpisah: ${orders[total]}.`,
            en: `With the coins in the outer loop, one coin is finished before the next one starts, so each mix is counted once: ${combos[total]}. With the total in the outer loop, any coin may be the last one, so 1 then ${x} and ${x} then 1 are counted separately: ${orders[total]}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] coins = {1, ${x}, ${y}};
    int[] first = new int[${total + 1}];
    int[] second = new int[${total + 1}];
    first[0] = 1;
    second[0] = 1;
    for (int coin : coins) {
        for (int t = coin; t <= ${total}; t++) first[t] += first[t - coin];
    }
    for (int t = 1; t <= ${total}; t++) {
        for (int coin : coins) {
            if (coin <= t) second[t] += second[t - coin];
        }
    }
    IO.println(first[${total}]);
    IO.println(second[${total}]);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-dynamic-programming-3-common-trace",
    prompt: {
      id: "dp[i][j] adalah panjang common subsequence terpanjang dari i karakter pertama a dan j karakter pertama b. a.charAt(0) adalah karakter pertama a. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis tabel seperti [[0, 0], [0, 1]].",
      en: "dp[i][j] is the length of the longest common subsequence of the first i characters of a and the first j of b. a.charAt(0) is the first character of a. Fill in the variables right after the given line has run. Write tables like [[0, 0], [0, 1]].",
    },
    explanation: {
      id: "Saat karakternya sama, sel mengambil diagonal kiri atas lalu tambah 1. Saat berbeda, sel menyalin yang lebih besar dari atas atau kiri. Baris tabel akhirnya 0 0 0 0, lalu 0 0 0 0, lalu 0 1 1 1, lalu 0 1 2 2.",
      en: "When the characters match, a cell takes the upper left diagonal plus 1. When they differ, it copies the larger of above and left. The final rows are 0 0 0 0, then 0 0 0 0, then 0 1 1 1, then 0 1 2 2.",
    },
    task: {
      type: "trace",
      code: `void main() {
    String a = "sea";
    String b = "eat";
    int[][] dp = new int[4][4];
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 3; j++) {
            boolean same = a.charAt(i - 1) == b.charAt(j - 1);
            dp[i][j] = same ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
}`,
      checkpoints: [
        { line: 8, visit: 4, variables: ["i", "j", "dp"] },
        { line: 8, visit: 6, variables: ["i", "j", "dp"] },
        { line: 8, visit: 8, variables: ["i", "j", "dp"] },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-which-items",
    prompt: predict,
    ...varying(
      [5, 6, 8],
      (int) => {
        const a = int(3, 6);
        const b = a + int(1, 3);
        return [a, b, b + int(1, a - 1)];
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Baris \`rows[i]\` berisi nilai terbaik memakai i barang pertama. Jika \`rows[i][left]\` berbeda dari baris di atasnya, barang i - 1 pasti diambil, lalu \`left\` berkurang sebesar beratnya. Di sini barang 0 dan 1 bernilai ${a + b}, lebih besar daripada barang 2 yang bernilai ${c}, jadi barang 2 dilewati walaupun nilainya paling besar sendirian.`,
          en: `Row \`rows[i]\` holds the best values using the first i items. If \`rows[i][left]\` differs from the row above, item i - 1 must have been taken, and \`left\` shrinks by its weight. Here items 0 and 1 are worth ${a + b}, more than the ${c} of item 2, so item 2 is skipped although it has the largest value on its own.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int[] weights = {4, 5, 7};
    int[] values = {${a}, ${b}, ${c}};
    int[][] rows = new int[4][10];
    for (int i = 0; i < 3; i++) {
        for (int cap = 0; cap <= 9; cap++) {
            rows[i + 1][cap] = rows[i][cap];
            if (cap >= weights[i]) {
                rows[i + 1][cap] = Math.max(rows[i][cap], rows[i][cap - weights[i]] + values[i]);
            }
        }
    }
    int left = 9;
    for (int i = 3; i >= 1; i--) {
        if (rows[i][left] != rows[i - 1][left]) {
            IO.println(i - 1);
            left -= weights[i - 1];
        }
    }
    IO.println(rows[3][9]);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-dynamic-programming-3-item-limit",
    prompt: {
      id: "Knapsack biasa (tiap barang sekali) mendapat aturan baru: tas hanya boleh berisi paling banyak K barang. Ada n barang dan kapasitas C.",
      en: "A normal knapsack (each item once) gets a new rule: the bag may hold at most K items. There are n items and the capacity is C.",
    },
    choices: [
      {
        prompt: { id: "State yang cukup (setelah memproses beberapa barang)", en: "A state that is enough (after some items are processed)" },
        options: [
          { id: "best[cap][count]: kapasitas dan jumlah barang", en: "best[cap][count]: capacity and number of items" },
          { id: "best[cap] saja", en: "best[cap] only" },
          { id: "best[count] untuk jumlah barang saja", en: "best[count] for the number of items only" },
        ],
      },
      {
        prompt: { id: "Waktu untuk mengisi tabel itu", en: "Time to fill that table" },
        options: [
          { id: "O(n + C + K)", en: "O(n + C + K)" },
          { id: "O(n × C × K)", en: "O(n × C × K)" },
          { id: "O(n × C)", en: "O(n × C)" },
        ],
      },
    ],
    explanation: {
      id: "Dua isian dengan kapasitas sama bisa memakai jumlah barang yang berbeda, dan itu menentukan apakah barang berikutnya masih boleh masuk. Jadi keduanya harus ada di state. Tiap barang memperbarui sekitar C × K sel, sehingga totalnya O(n × C × K).",
      en: "Two fillings with the same capacity may use different numbers of items, and that decides whether the next item may still go in. So both belong in the state. Each item updates about C × K cells, so the total is O(n × C × K).",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-count-picks",
    prompt: {
      id: "ways[j] adalah banyaknya cara memilih j huruf pertama target, sesuai urutan, dari huruf word yang sudah dibaca. word.charAt(i) adalah huruf di indeks i. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 0, 0].",
      en: "ways[j] is the number of ways to pick the first j letters of target, in order, from the letters of word read so far. word.charAt(i) is the letter at index i. Fill in the variables right after the given line has run. Write arrays like [1, 0, 0].",
    },
    explanation: {
      id: "Saat huruf cocok, cara yang memakainya ditambahkan ke cara yang melewatinya: `ways[j] += ways[j - 1]`. Loop `j` turun agar satu huruf tidak dipakai dua kali. Setelah empat huruf l, `ways` menjadi [1, 4, 6]: ada 6 pasangan.",
      en: "When a letter matches, the ways that use it are added to the ways that skip it: `ways[j] += ways[j - 1]`. The loop over `j` goes down so one letter is not used twice. After four letters l, `ways` is [1, 4, 6]: there are 6 pairs.",
    },
    task: {
      type: "trace",
      code: `void main() {
    String word = "llull";
    String target = "ll";
    int[] ways = {1, 0, 0};
    for (int i = 0; i < word.length(); i++) {
        for (int j = 2; j >= 1; j--) {
            if (word.charAt(i) == target.charAt(j - 1)) {
                ways[j] += ways[j - 1];
            }
        }
    }
}`,
      checkpoints: [
        { line: 8, visit: 3, variables: ["i", "j", "ways"] },
        { line: 8, visit: 6, variables: ["i", "j", "ways"] },
        { line: 8, visit: 7, variables: ["i", "j", "ways"] },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-equal-split",
    prompt: {
      id: "canSplit(nums) harus mengembalikan true jika semua angka bisa dibagi ke dua kelompok dengan total yang sama, setiap angka masuk tepat satu kelompok. Array kosong hasilnya true. Ada paling banyak 50 angka bulat dari 1 sampai 50. Waktunya harus O(banyak angka × total).",
      en: "canSplit(nums) must return true when all numbers can be divided into two groups with the same total, each number going into exactly one group. An empty array gives true. There are at most 50 whole numbers from 1 to 50. It must run in O(count of numbers × total).",
    },
    starter: `boolean canSplit(int[] nums) {
    return false;
}`,
    solution: `boolean canSplit(int[] nums) {
    int total = 0;
    for (int x : nums) total += x;
    if (total % 2 != 0) return false;
    int half = total / 2;
    boolean[] can = new boolean[half + 1];
    can[0] = true;
    for (int x : nums) {
        for (int s = half; s >= x; s--) {
            if (can[s - x]) can[s] = true;
        }
    }
    return can[half];
}`,
    explanation: {
      id: "Total harus genap, lalu cukup cari satu kelompok bertotal setengahnya. `can[s]` berarti total s bisa dibuat, dan `s` berjalan turun agar tiap angka dipakai sekali. Membagi angka dari yang terbesar ke kelompok yang lebih ringan bisa gagal.",
      en: "The total must be even, and then one group with half of it is enough. `can[s]` means the total s can be made, and `s` goes downward so each number is used once. Handing out numbers from the largest to the lighter group can fail.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canSplit(new int[]{1, 5, 11, 5})", expected: "true" },
        { call: "canSplit(new int[]{3, 3, 2, 2, 2})", expected: "true" },
        { call: "canSplit(new int[]{1, 2, 5})", expected: "false" },
        { call: "canSplit(new int[]{})", expected: "true", hidden: true },
        { call: "canSplit(new int[]{7})", expected: "false", hidden: true },
        { call: "canSplit(new int[]{5, 4, 4, 3, 2, 2})", expected: "true", hidden: true },
        { call: "canSplit(IntStream.range(0, 41).map(i -> 2).toArray())", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-3-rod",
    prompt: {
      id: "Sebatang logam sepanjang length dipotong menjadi potongan bulat. prices[i] adalah harga potongan sepanjang i + 1, dan satu panjang boleh dijual berkali-kali. bestPrice(prices, length) harus mengembalikan total harga terbesar. prices punya 1 sampai 10 harga dari 0 sampai 1000, dan 0 ≤ length ≤ 60. Untuk length 0 hasilnya 0. Waktunya harus O(length × banyak harga). Kode awal salah untuk sebagian input. Perbaiki.",
      en: "A metal rod of the given length is cut into whole pieces. prices[i] is the price of a piece of length i + 1, and one length may be sold many times. bestPrice(prices, length) must return the largest total price. prices has 1 to 10 prices from 0 to 1000, and 0 ≤ length ≤ 60. For length 0 the result is 0. It must run in O(length × number of prices). The starting code is wrong for some inputs. Fix it.",
    },
    starter: `int bestPrice(int[] prices, int length) {
    int left = length;
    int total = 0;
    while (left > 0) {
        int pick = 1;
        for (int size = 2; size <= prices.length && size <= left; size++) {
            if (prices[size - 1] * pick > prices[pick - 1] * size) pick = size;
        }
        total += prices[pick - 1];
        left -= pick;
    }
    return total;
}`,
    solution: `int bestPrice(int[] prices, int length) {
    int[] best = new int[length + 1];
    for (int n = 1; n <= length; n++) {
        for (int size = 1; size <= prices.length && size <= n; size++) {
            best[n] = Math.max(best[n], best[n - size] + prices[size - 1]);
        }
    }
    return best[length];
}`,
    explanation: {
      id: "Kode awal greedy: ia selalu memotong ukuran dengan harga per panjang tertinggi, lalu sisanya bisa bernilai rendah. `best[n]` mencoba setiap ukuran sebagai potongan terakhir dan menambahkan `best[n - size]`. Karena ukuran boleh berulang, tiap panjang boleh memakai semua ukuran.",
      en: "The starting code is greedy: it always cuts the size with the highest price per length, and the rest may then be worth little. `best[n]` tries every size as the last piece and adds `best[n - size]`. Sizes may repeat, so every length may use all of them.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestPrice(new int[]{1, 5, 8, 9}, 4)", expected: "10" },
        { call: "bestPrice(new int[]{2, 5}, 4)", expected: "10" },
        { call: "bestPrice(new int[]{1}, 0)", expected: "0", hidden: true },
        { call: "bestPrice(new int[]{4}, 3)", expected: "12", hidden: true },
        { call: "bestPrice(new int[]{1, 10, 16}, 4)", expected: "20", hidden: true },
        { call: "bestPrice(new int[]{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, 60)", expected: "60", hidden: true },
      ],
    },
  },
];

export const dynamicProgramming3: LevelContent = {
  lesson: {
    level: "dynamic-programming-3",
    sections: [
      {
        title: { id: "Ambil atau lewati", en: "Take it or leave it" },
        body: {
          id: "Kamu mengemas tas dengan batas berat. Untuk setiap barang ada dua pilihan: bawa, lalu kapasitas berkurang, atau tinggalkan, lalu kapasitas tetap.\n\nMencoba semua kombinasi butuh sekitar 2^n langkah. Dynamic programming menyimpan hasil terbaik untuk setiap kapasitas, sehingga kombinasi yang berujung pada keadaan sama tidak dihitung ulang.\n\nPola ambil atau lewati muncul juga pada dua teks: pakai karakter ini, atau lewati.\n\nGreedy sering menggoda di sini, misalnya selalu mengambil barang dengan nilai per berat tertinggi. Cara itu bisa menyisakan ruang kosong yang terbuang. Dynamic programming membandingkan kedua pilihan untuk setiap keadaan, sehingga tidak perlu menebak di awal.\n\nJawaban setiap keadaan adalah yang terbaik dari pilihan-pilihannya.",
          en: "You pack a bag with a weight limit. Each item has two options: carry it, and the capacity shrinks, or leave it, and the capacity stays.\n\nTrying every combination takes about 2^n steps. Dynamic programming stores the best result for each capacity, so combinations that lead to the same situation are not computed again.\n\nThe take-or-skip pattern also appears with two texts: use this character, or skip it.\n\nGreedy is tempting here, for example always taking the item with the highest value per weight. That can leave wasted empty space. Dynamic programming compares both options for every situation, so there is no need to guess early.\n\nThe answer for each situation is the best of its options.",
        },
      },
      {
        title: { id: "Knapsack dengan satu array", en: "Knapsack with one array" },
        body: {
          id: "State: `best[cap]` adalah nilai terbesar dengan kapasitas cap, memakai barang yang sudah diproses.\n\nTransition untuk satu barang: bandingkan `best[cap]` (lewati) dengan `best[cap - weight] + value` (ambil).\n\nArah loop sangat penting. Jika setiap barang hanya boleh sekali, jalankan cap dari besar ke kecil, agar nilai yang dibaca belum memakai barang ini. Jika barang boleh berulang, jalankan dari kecil ke besar.\n\nProgram di bawah punya barang (berat 2, nilai 5) dan (berat 3, nilai 8). Setelah barang pertama, tabelnya 0 0 5 5 5 5. Barang kedua mengubahnya menjadi 0 0 5 8 8 13.",
          en: "State: `best[cap]` is the largest value with capacity cap, using the items processed so far.\n\nTransition for one item: compare `best[cap]` (skip) with `best[cap - weight] + value` (take).\n\nThe loop direction matters a lot. If each item may be used once, run cap from high to low, so the value you read does not use this item yet. If items may repeat, run from low to high.\n\nThe program below has items (weight 2, value 5) and (weight 3, value 8). After the first item the table is 0 0 5 5 5 5. The second turns it into 0 0 5 8 8 13.",
        },
        code: `void main() {
    int[][] items = {{2, 5}, {3, 8}};
    int[] best = new int[6];
    for (int[] item : items) {
        int weight = item[0];
        int value = item[1];
        for (int cap = 5; cap >= weight; cap--) {
            best[cap] = Math.max(best[cap], best[cap - weight] + value);
        }
        IO.println(Arrays.toString(best));
    }
}`,
      },
      {
        title: { id: "Subsequence pada dua teks", en: "Subsequences of two texts" },
        body: {
          id: "Subsequence mengambil karakter sesuai urutan, boleh melompat. Substring harus bersambung.\n\nUntuk common subsequence terpanjang, `dp[i][j]` melihat i karakter pertama teks A dan j karakter pertama teks B. Jika karakter terakhirnya sama, yaitu `a.charAt(i - 1) == b.charAt(j - 1)`, hasilnya `dp[i - 1][j - 1] + 1`. Jika berbeda, ambil yang lebih besar dari `dp[i - 1][j]` dan `dp[i][j - 1]`.\n\nBaris 0 dan kolom 0 bernilai 0, karena teks kosong tidak punya kesamaan. `new int[n + 1][m + 1]` sudah mengisinya dengan 0.",
          en: "A subsequence takes characters in order and may skip. A substring must be contiguous.\n\nFor the longest common subsequence, `dp[i][j]` looks at the first i characters of text A and the first j of text B. If their last characters match, that is `a.charAt(i - 1) == b.charAt(j - 1)`, the result is `dp[i - 1][j - 1] + 1`. If not, take the larger of `dp[i - 1][j]` and `dp[i][j - 1]`.\n\nRow 0 and column 0 are 0, because an empty text shares nothing. `new int[n + 1][m + 1]` already fills them with 0.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tulis dulu pilihan di satu langkah, lalu state yang cukup untuk membedakan keadaan.\n\nCek apakah sesuatu boleh dipakai ulang, karena itu menentukan arah loop. Untuk mencari minimum, tandai state yang mustahil dengan `Integer.MAX_VALUE`, bukan 0, dan jangan tambahkan apa pun ke nilai itu.\n\nBiaya knapsack adalah jumlah barang kali kapasitas. Kapasitas yang sangat besar membuat tabelnya mahal walaupun barangnya sedikit.",
          en: "First write down the choices in one step, then a state that is enough to tell situations apart.\n\nCheck whether something may be reused, because that decides the loop direction. When looking for a minimum, mark impossible states with `Integer.MAX_VALUE`, not 0, and never add anything to that value.\n\nKnapsack cost is the number of items times the capacity. A very large capacity makes the table expensive even with few items.",
        },
      },
    ],
  },
  questions,
};

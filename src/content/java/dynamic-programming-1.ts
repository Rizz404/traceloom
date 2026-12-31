import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "dynamic-programming-1" };

const questions: Question[] = [
  {
    ...base,
    id: "java-dynamic-programming-1-fill",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "Fill in the variables right after the given line has run. Write arrays like [1, 2].",
    },
    explanation: {
      id: "Setiap isi baru adalah isi sebelumnya ditambah dua kali isi dua langkah ke belakang. Hasilnya 7, 9, 23, lalu 41. Sel yang belum diisi masih 0. Kesalahan umum adalah lupa mengalikan 2, atau menukar `dp[i - 1]` dengan `dp[i - 2]`.",
      en: "Each new entry is the previous one plus twice the one two steps back. The results are 7, 9, 23 and then 41. Cells not filled yet are still 0. Common mistakes are forgetting the factor of 2, or swapping `dp[i - 1]` and `dp[i - 2]`.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[] dp = new int[6];
    dp[0] = 3;
    dp[1] = 1;
    for (int i = 2; i < 6; i++) {
        dp[i] = dp[i - 1] + 2 * dp[i - 2];
    }
}`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["i", "dp"] },
        { line: 6, visit: 2, variables: ["i", "dp"] },
        { line: 6, visit: 4, variables: ["i", "dp"] },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-1-transition",
    prompt: {
      id: "Kamu naik tangga dengan langkah 1, 2, atau 3 anak tangga. dp[i] adalah banyaknya cara mencapai anak tangga i (urutan langkah penting), dengan dp[0] = 1 dan indeks negatif dianggap bernilai 0.",
      en: "You climb stairs taking 1, 2 or 3 steps at a time. dp[i] is the number of ways to reach step i (the order of moves matters), with dp[0] = 1 and negative indexes counting as 0.",
    },
    choices: [
      {
        prompt: { id: "Transition untuk i ≥ 1", en: "Transition for i ≥ 1" },
        options: [
          { id: "dp[i - 1] + 3", en: "dp[i - 1] + 3" },
          { id: "dp[i - 1] + dp[i - 2] + dp[i - 3]", en: "dp[i - 1] + dp[i - 2] + dp[i - 3]" },
          { id: "3 * dp[i - 1]", en: "3 * dp[i - 1]" },
        ],
      },
      {
        prompt: { id: "Nilai dp[6]", en: "Value of dp[6]" },
        options: [
          { id: "24", en: "24" },
          { id: "13", en: "13" },
          { id: "32", en: "32" },
        ],
      },
    ],
    explanation: {
      id: "Langkah terakhir panjangnya 1, 2, atau 3, jadi jumlahkan cara mencapai i - 1, i - 2, dan i - 3. Nilainya 1, 1, 2, 4, 7, 13, 24, sehingga dp[6] = 24. Di kode, indeks negatif memunculkan `ArrayIndexOutOfBoundsException`, jadi periksa dulu apakah indeksnya tidak negatif.",
      en: "The last move has length 1, 2 or 3, so add the ways to reach i - 1, i - 2 and i - 3. The values are 1, 1, 2, 4, 7, 13, 24, so dp[6] = 24. In code, a negative index raises `ArrayIndexOutOfBoundsException`, so check first that the index is not negative.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "java-dynamic-programming-1-stones",
    prompt: {
      id: "Kamu berdiri di batu pertama dan harus sampai ke batu terakhir. Setiap lompatan maju 1 atau 2 batu. Kamu membayar cost setiap batu yang kamu injak, termasuk batu pertama dan terakhir. minCost(cost) harus mengembalikan total termurah, atau 0 untuk array kosong. Ada paling banyak 1000 batu, dengan cost dari -1000 sampai 1000. Waktunya harus O(n).",
      en: "You stand on the first stone and must reach the last one. Each jump moves 1 or 2 stones forward. You pay the cost of every stone you stand on, including the first and the last. minCost(cost) must return the cheapest total, or 0 for an empty array. There are at most 1000 stones, with costs from -1000 to 1000. It must run in O(n).",
    },
    starter: `int minCost(int[] cost) {
    return 0;
}`,
    solution: `int minCost(int[] cost) {
    if (cost.length == 0) return 0;
    int[] dp = new int[cost.length];
    dp[0] = cost[0];
    for (int i = 1; i < cost.length; i++) {
        int before = i >= 2 ? Math.min(dp[i - 1], dp[i - 2]) : dp[i - 1];
        dp[i] = before + cost[i];
    }
    return dp[cost.length - 1];
}`,
    explanation: {
      id: "State `dp[i]` adalah biaya termurah untuk berdiri di batu i. Kamu datang dari i - 1 atau i - 2, jadi ambil yang lebih murah lalu tambah `cost[i]`. Memilih batu termurah berikutnya secara serakah bisa salah.",
      en: "The state `dp[i]` is the cheapest cost to stand on stone i. You came from i - 1 or i - 2, so take the cheaper one and add `cost[i]`. Greedily picking the cheapest next stone can be wrong.",
    },
    task: {
      type: "code",
      tests: [
        { call: "minCost(new int[]{3, 40, 3, 3})", expected: "9" },
        { call: "minCost(new int[]{7, 1, 2})", expected: "9" },
        { call: "minCost(new int[]{})", expected: "0", hidden: true },
        { call: "minCost(new int[]{4})", expected: "4", hidden: true },
        { call: "minCost(new int[]{3, -2, 5})", expected: "6", hidden: true },
        { call: "minCost(IntStream.range(0, 60).map(i -> 1).toArray())", expected: "31", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-1-skip-neighbor",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "`take` adalah nilai jika koin i diambil, sehingga tetangganya dilewati. `dp[i]` memilih yang lebih besar antara `take` dan `dp[i - 1]`. Pada i = 2 nilai lama 9 menang atas `take` 8. Baris terakhir memakai `Arrays.toString` untuk mencetak seluruh array.",
      en: "`take` is the value if coin i is taken, which skips its neighbor. `dp[i]` keeps the larger of `take` and `dp[i - 1]`. At i = 2 the old value 9 beats `take`, which is 8. The last line uses `Arrays.toString` to print the whole array.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[] coins = {6, 9, 2, 11};
    int[] dp = new int[coins.length];
    dp[0] = coins[0];
    dp[1] = Math.max(coins[0], coins[1]);
    for (int i = 2; i < coins.length; i++) {
        int take = dp[i - 2] + coins[i];
        dp[i] = Math.max(dp[i - 1], take);
        IO.println(i + " " + take + " " + dp[i]);
    }
    IO.println(Arrays.toString(dp));
}`,
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-1-table-cost",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali, dengan n minimal 1. Berapa jumlahnya untuk n = 12, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once, with n at least 1. How many are there for n = 12, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Loop luar mengisi state 2 sampai n, yaitu n - 1 state. Tiap state melihat dua pendahulu. Totalnya 2n - 2, linear, karena banyak transition per state tetap.",
      en: "The outer loop fills states 2 to n, which is n - 1 states. Each state looks at two predecessors. The total is 2n - 2, linear, because the number of transitions per state is fixed.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    long[] dp = new long[n + 1];
    dp[0] = 1;
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        for (int back = 1; back <= 2; back++) {
            IO.println(i + " " + back);
            dp[i] += dp[i - back];
        }
    }
}`,
      call: "work(n)",
      n: 12,
      formula: "2n - 2",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "java-dynamic-programming-1-broken-steps",
    prompt: {
      id: "Kamu mulai di anak tangga 0 dan naik ke anak tangga n dengan langkah 1 atau 2. Anak tangga yang ada di broken tidak boleh diinjak. ways(n, broken) harus mengembalikan banyaknya cara (urutan langkah penting) sebagai long. 0 ≤ n ≤ 60, broken berisi nomor dari 1 sampai n. Untuk n = 0 hasilnya 1. Waktunya harus polynomial, bukan mencoba setiap jalur.",
      en: "You start at step 0 and climb to step n taking 1 or 2 steps at a time. Steps listed in broken must not be stepped on. ways(n, broken) must return the number of ways (the order of moves matters) as a long. 0 ≤ n ≤ 60, and broken holds numbers from 1 to n. For n = 0 the result is 1. It must run in polynomial time, not try every path.",
    },
    starter: `long ways(int n, int[] broken) {
    return 0;
}`,
    solution: `long ways(int n, int[] broken) {
    boolean[] bad = new boolean[n + 1];
    for (int step : broken) bad[step] = true;
    long[] dp = new long[n + 1];
    dp[0] = 1;
    for (int i = 1; i <= n; i++) {
        if (bad[i]) continue;
        dp[i] = dp[i - 1] + (i >= 2 ? dp[i - 2] : 0);
    }
    return dp[n];
}`,
    explanation: {
      id: "`dp[i]` adalah banyaknya cara berdiri di i. Anak tangga rusak tetap bernilai default 0, sehingga tidak meneruskan cara apa pun. Selain itu jumlahkan `dp[i - 1]` dan `dp[i - 2]`, tetapi hanya pakai `dp[i - 2]` saat i ≥ 2. `int` tidak cukup untuk n = 60.",
      en: "`dp[i]` is the number of ways to stand on step i. A broken step keeps the default 0, so it passes no ways on. Otherwise add `dp[i - 1]` and `dp[i - 2]`, using `dp[i - 2]` only when i ≥ 2. An `int` is not enough for n = 60.",
    },
    task: {
      type: "code",
      tests: [
        { call: "ways(5, new int[]{})", expected: "8" },
        { call: "ways(5, new int[]{2})", expected: "2" },
        { call: "ways(0, new int[]{})", expected: "1", hidden: true },
        { call: "ways(6, new int[]{6})", expected: "0", hidden: true },
        { call: "ways(5, new int[]{1, 2})", expected: "0", hidden: true },
        { call: "ways(60, new int[]{})", expected: "2504730781961L", hidden: true },
      ],
    },
  },
];

export const dynamicProgramming1: LevelContent = {
  lesson: {
    level: "dynamic-programming-1",
    sections: [
      {
        title: { id: "Menyusun dari bawah", en: "Building from the bottom" },
        body: {
          id: "Bayangkan menyusun batu bata. Bata di lapisan atas hanya bisa dipasang setelah lapisan di bawahnya ada. Kamu tidak perlu rekursi. Cukup pasang dari bawah ke atas.\n\nDynamic programming memecah soal menjadi soal kecil yang hasilnya dipakai berulang. Pada memoization kamu mulai dari atas dan mencatat. Di sini kamu mengisi tabel dari kasus terkecil, sehingga setiap nilai yang dibutuhkan sudah tersedia.\n\nTanda soal yang cocok ada dua. Jawaban besar bisa disusun dari jawaban yang lebih kecil, dan jawaban kecil yang sama dibutuhkan lebih dari sekali. Jika setiap bagian hanya dipakai sekali, seperti pada merge sort, tabel tidak menghemat apa-apa.\n\nUntuk mulai, hitung beberapa kasus kecil dengan tangan. Pola hubungannya sering terlihat dari situ.",
          en: "Picture laying bricks. A brick in an upper layer can be placed only after the layer under it exists. You need no recursion. Just build from the bottom up.\n\nDynamic programming splits a problem into smaller ones whose results are reused. With memoization you start at the top and take notes. Here you fill a table from the smallest case, so every value you need is already there.\n\nTwo signs show that a problem fits. A large answer can be built from smaller ones, and the same small answer is needed more than once. If every part is used only once, as in merge sort, a table saves nothing.\n\nTo start, work out a few small cases by hand. The relation between them often shows up there.",
        },
      },
      {
        title: { id: "State, transition, dan kasus dasar", en: "State, transition and base case" },
        body: {
          id: "State adalah arti satu sel tabel, ditulis dengan kalimat. Contoh: `dp[i]` adalah banyaknya cara mencapai anak tangga i.\n\nTransition adalah cara menghitung sel itu dari sel yang lebih kecil. Tanyakan: apa langkah terakhirnya? Jika bisa 1 atau 2 anak tangga, maka `dp[i] = dp[i - 1] + dp[i - 2]`.\n\nKasus dasar adalah sel yang tidak bisa dihitung dengan rumus itu. Di sini `dp[0]` dan `dp[1]` sama dengan 1. Jawaban akhir ada di `dp[n]`, jadi array-nya butuh panjang `n + 1`.\n\nUrutan pengisian juga penting. Sel yang dibaca harus sudah terisi. Membaca sel yang belum diisi tidak memunculkan error: `new int[n]` berisi 0, sehingga hasilnya salah tanpa peringatan.",
          en: "The state is the meaning of one table cell, written as a sentence. For example: `dp[i]` is the number of ways to reach step i.\n\nThe transition is how that cell is computed from smaller ones. Ask: what was the last move? If it can be 1 or 2 steps, then `dp[i] = dp[i - 1] + dp[i - 2]`.\n\nA base case is a cell the formula cannot compute. Here `dp[0]` and `dp[1]` are 1. The final answer is in `dp[n]`, so the array needs length `n + 1`.\n\nThe filling order matters too. A cell you read must already be filled. Reading a cell that is not filled raises no error: `new int[n]` holds 0, so the result is silently wrong.",
        },
      },
      {
        title: { id: "Jejak tabel", en: "Tracing the table" },
        body: {
          id: "Program di bawah mencari deretan angka dengan jumlah terbesar yang bersambung. State-nya: `dp[i]` adalah jumlah terbaik yang berakhir di posisi i.\n\nBaris 7 memilih: mulai baru di `nums[i]`, atau sambung dari sebelumnya. Untuk input ini tabelnya berisi 6, -3, 7, 5.\n\nPerhatikan bahwa jawaban bukan sel terakhir. Baris 8 menyimpan nilai terbesar dari seluruh tabel, yaitu 7. Letak jawaban ditentukan oleh arti state.",
          en: "The program below finds the largest sum of a contiguous stretch of numbers. Its state: `dp[i]` is the best sum ending at position i.\n\nLine 7 chooses: start fresh at `nums[i]`, or extend the previous one. For this input the table holds 6, -3, 7, 5.\n\nNote that the answer is not the last cell. Line 8 keeps the largest value of the whole table, which is 7. The meaning of the state decides where the answer is.",
        },
        code: `void main() {
    int[] nums = {6, -9, 7, -2};
    int[] dp = new int[nums.length];
    dp[0] = nums[0];
    int best = dp[0];
    for (int i = 1; i < nums.length; i++) {
        dp[i] = Math.max(nums[i], dp[i - 1] + nums[i]);
        best = Math.max(best, dp[i]);
    }
    IO.println(Arrays.toString(dp));
    IO.println(best);
}`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan paling umum adalah state yang kabur. Jika kamu tidak bisa mengucapkan arti `dp[i]` dalam satu kalimat, rumusnya akan sulit benar. Kesalahan lain adalah kasus dasar yang terlewat, batas loop yang meleset satu, dan `int` yang overflow.\n\nBiayanya sebanyak state dikali pekerjaan per state. Untuk contoh di atas itu O(n) waktu dan O(n) memori. Jika transition hanya melihat satu atau dua sel terakhir, tabel bisa diganti dengan beberapa variabel.",
          en: "The most common mistake is a vague state. If you cannot say what `dp[i]` means in one sentence, the formula will be hard to get right. Other mistakes are a missing base case, a loop bound that is off by one, and an `int` that overflows.\n\nThe cost is the number of states times the work per state. For the example above that is O(n) time and O(n) memory. If the transition only looks at the last one or two cells, a few variables can replace the table.",
        },
      },
    ],
  },
  questions,
};

import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "dynamic-programming-3" };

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
        { call: "longestRise(IntStream.range(0, 40).toArray())", expected: "40", hidden: true },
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

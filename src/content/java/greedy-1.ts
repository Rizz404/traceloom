import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "greedy-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

const questions: Question[] = [
  {
    ...base,
    id: "java-greedy-1-coins",
    prompt: predict,
    explanation: {
      id: "Greedy mengambil koin terbesar sebanyak mungkin, lalu pindah ke koin berikutnya. 94 = 3x25 + 1x10 + 1x5 + 4x1. `rest / coin` adalah pembagian integer, jadi sisanya dibuang. Ingat bahwa `rest` berkurang setelah setiap jenis koin.",
      en: "Greedy takes as many of the largest coin as it can, then moves to the next coin. 94 = 3x25 + 1x10 + 1x5 + 4x1. `rest / coin` is integer division, so the remainder is dropped. Remember that `rest` goes down after each coin type.",
    },
    task: {
      type: "output",
      code: `void main() {
    int rest = 94;
    for (int coin : new int[]{25, 10, 5, 1}) {
        int count = rest / coin;
        IO.println(coin + " x " + count);
        rest -= count * coin;
    }
}`,
    },
  },
  {
    ...base,
    id: "java-greedy-1-counterexample",
    prompt: {
      id: "Koin yang tersedia bernilai 7, 5, dan 1, masing-masing tanpa batas. Untuk jumlah 10, greedy selalu mengambil koin terbesar yang masih muat. Berapa koin yang dipakai greedy, dan berapa koin paling sedikit yang mungkin?",
      en: "The coins are worth 7, 5 and 1, each without limit. For the amount 10, greedy always takes the largest coin that still fits. How many coins does greedy use, and what is the fewest possible?",
    },
    choices: [
      {
        prompt: { id: "Greedy dan paling sedikit", en: "Greedy and fewest" },
        options: [
          { id: "Greedy 2, paling sedikit 2", en: "Greedy 2, fewest 2" },
          { id: "Greedy 4, paling sedikit 4", en: "Greedy 4, fewest 4" },
          { id: "Greedy 4, paling sedikit 2", en: "Greedy 4, fewest 2" },
          { id: "Greedy 10, paling sedikit 2", en: "Greedy 10, fewest 2" },
        ],
      },
    ],
    explanation: {
      id: "Greedy mengambil 7, lalu 1 sebanyak tiga kali, jadi 4 koin. Padahal 5 + 5 hanya 2 koin. Pilihan yang terbaik saat ini tidak selalu menghasilkan jawaban terbaik secara keseluruhan.",
      en: "Greedy takes 7, then 1 three times, so 4 coins. But 5 + 5 is only 2 coins. The best choice right now does not always lead to the best answer overall.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "java-greedy-1-cheapest",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setelah `Arrays.sort`, harga menjadi 3, 4, 7, 9. Tiga barang pertama menghabiskan 14, menyisakan 2. Barang berharga 9 tidak muat, dan `break` menghentikan loop.",
      en: "After `Arrays.sort`, the prices are 3, 4, 7, 9. The first three items cost 14 and leave 2. The item priced 9 does not fit, and `break` ends the loop.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[] prices = {7, 3, 9, 4};
    Arrays.sort(prices);
    int money = 16;
    int bought = 0;
    for (int price : prices) {
        if (price > money) break;
        money -= price;
        bought++;
    }
    IO.println(bought);
}`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["price", "money", "bought"] },
        { line: 9, visit: 3, variables: ["price", "money", "bought"] },
      ],
    },
  },
  {
    ...base,
    id: "java-greedy-1-ratio-fails",
    prompt: predict,
    explanation: {
      id: "Barang A punya nilai per berat tertinggi, jadi diambil dulu. Sisa kapasitas 5 tidak cukup untuk B atau C. Total 56, padahal B + C bernilai 70, sehingga greedy gagal saat barang harus diambil utuh. Cast `(double)` dibutuhkan agar pembagian tidak membuang pecahan.",
      en: "Item A has the highest value per weight, so it is taken first. The remaining capacity 5 is too small for B or C. The total is 56, while B + C are worth 70, so greedy fails when items must be taken whole. The `(double)` cast is needed so the division keeps the fraction.",
    },
    task: {
      type: "output",
      code: `record Item(String name, int weight, int value) {
    double ratio() {
        return (double) value / weight;
    }
}

void main() {
    Item[] items = {new Item("B", 7, 35), new Item("A", 9, 56), new Item("C", 7, 35)};
    Arrays.sort(items, (x, y) -> Double.compare(y.ratio(), x.ratio()));
    int room = 14;
    int total = 0;
    for (Item item : items) {
        if (item.weight() > room) continue;
        IO.println(item.name());
        room -= item.weight();
        total += item.value();
    }
    IO.println(total + " " + room);
}`,
    },
  },
  {
    ...base,
    id: "java-greedy-1-coin-cost",
    prompt: {
      id: "work(n) membayar jumlah n dengan koin 6 dan 1, koin terbesar dulu. Hitung hanya pemanggilan IO.println(), yaitu satu per koin. Berapa jumlahnya untuk n = 17, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) pays the amount n with coins 6 and 1, largest coin first. Count only the IO.println() calls, one per coin. How many are there for n = 17, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada floor(n / 6) koin 6 dan n - 6 x floor(n / 6) koin 1. Jumlahnya n - 5 x floor(n / 6). Nilainya naik turun, tetapi secara keseluruhan tumbuh linear, kira-kira n / 6.",
      en: "There are floor(n / 6) coins of 6 and n - 6 x floor(n / 6) coins of 1. The total is n - 5 x floor(n / 6). The value goes up and down, but overall it grows linearly, about n / 6.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    int rest = n;
    for (int coin : new int[]{6, 1}) {
        while (rest >= coin) {
            IO.println("coin " + coin);
            rest -= coin;
        }
    }
}`,
      call: "work(n)",
      n: 17,
      formula: "n-5*floor(n/6)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "java-greedy-1-fill-bag",
    version: 2,
    prompt: {
      id: "Sebuah tas memuat capacity kg. Setiap elemen goods adalah {hargaPerKg, kg}. Ada paling banyak 100 barang, dan semua angka, termasuk capacity, bulat dari 0 sampai 1000. Kamu boleh mengambil sebagian dari sebuah barang, dalam kg bulat. Tulis bestValue(goods, capacity) yang mengembalikan nilai total terbesar yang bisa dibawa. Tas boleh tidak penuh.",
      en: "A bag holds capacity kg. Every element of goods is {pricePerKg, kg}. There are at most 100 items, and all numbers, including capacity, are whole numbers from 0 to 1000. You may take part of an item, in whole kg. Write bestValue(goods, capacity), which returns the largest total value you can carry. The bag does not have to be full.",
    },
    starter: `int bestValue(int[][] goods, int capacity) {
    return 0;
}`,
    solution: `int bestValue(int[][] goods, int capacity) {
    int[][] sorted = goods.clone();
    Arrays.sort(sorted, (a, b) -> Integer.compare(b[0], a[0]));
    int room = capacity;
    int total = 0;
    for (int[] item : sorted) {
        int take = Math.min(item[1], room);
        total += take * item[0];
        room -= take;
    }
    return total;
}`,
    explanation: {
      id: "Ambil harga per kg tertinggi lebih dulu. Karena barang boleh dipecah, menukar 1 kg murah dengan 1 kg mahal tidak pernah merugikan, jadi greedy di sini benar. `clone()` membuat array luar baru, sehingga urutan `goods` milik pemanggil tidak berubah.",
      en: "Take the highest price per kg first. Because items can be split, swapping 1 kg of a cheap one for 1 kg of an expensive one never hurts, so greedy is correct here. `clone()` makes a new outer array, so the caller's `goods` keeps its order.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestValue(new int[][]{{2, 5}, {9, 3}, {4, 4}}, 6)", expected: "39" },
        { call: "bestValue(new int[][]{{3, 2}}, 10)", expected: "6" },
        { call: "bestValue(new int[][]{}, 5)", expected: "0", hidden: true },
        { call: "bestValue(new int[][]{{9, 4}}, 0)", expected: "0", hidden: true },
        { call: "bestValue(new int[][]{{5, 2}, {5, 2}, {1, 9}}, 5)", expected: "21", hidden: true },
        { call: "bestValue(new int[][]{{1, 1}, {10, 0}, {6, 8}}, 3)", expected: "18", hidden: true },
        { call: "bestValue(new int[][]{{2, 20}, {10, 1}}, 1)", expected: "10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-greedy-1-skip-and-continue",
    prompt: predict,
    ...varying(
      [22, 15, 9, 3, 0],
      (int) => [int(20, 24), int(15, 18), int(7, 9), int(2, 3), int(0, 1)],
      ([big, mid, small, tiny, extra]) => ({
        explanation: {
          id: `\`Arrays.sort\` mengurutkan dari yang termurah, jadi loop berjalan mundur untuk memeriksa yang termahal dulu. ${big} muat, ${mid} tidak muat karena sisa uang hanya ${small + tiny + extra}, lalu \`continue\` melompatinya. Loop tidak berhenti, jadi ${small} dan ${tiny} masih dibeli.`,
          en: `\`Arrays.sort\` orders from the cheapest, so the loop runs backwards to check the most expensive first. ${big} fits, ${mid} does not because only ${small + tiny + extra} is left, so \`continue\` skips it. The loop does not stop, so ${small} and ${tiny} are still bought.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int[] prices = {${mid}, ${tiny}, ${small}, ${big}};
    Arrays.sort(prices);
    int money = ${big + small + tiny + extra};
    for (int i = prices.length - 1; i >= 0; i--) {
        if (prices[i] > money) continue;
        money -= prices[i];
        IO.println(prices[i]);
    }
    IO.println("left " + money);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-greedy-1-largest-number",
    prompt: predict,
    ...varying(
      [7, 1, 4, 6],
      (int) => [int(7, 9), int(1, 2), int(3, 4), int(5, 6)],
      ([a, d, c, b]) => ({
        explanation: {
          id: `Setelah \`Arrays.sort\` urutannya ${d}, ${c}, ${b}, ${a}, lalu loop membacanya dari belakang. Setiap putaran menggeser hasil satu tempat (dikali 10) lalu menambah digit. Digit terbesar ${a} menempati tempat ribuan, jadi hasil akhirnya ${a}${b}${c}${d}.`,
          en: `After \`Arrays.sort\` the order is ${d}, ${c}, ${b}, ${a}, and the loop reads it from the end. Every round shifts the result one place (times 10) and adds a digit. The largest digit ${a} gets the thousands place, so the final result is ${a}${b}${c}${d}.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int[] digits = {${a}, ${d}, ${c}, ${b}};
    Arrays.sort(digits);
    int best = 0;
    for (int i = digits.length - 1; i >= 0; i--) {
        best = best * 10 + digits[i];
        IO.println(best);
    }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-greedy-1-limited-coins",
    prompt: predict,
    ...varying(
      [3, 2, 2, 2],
      (int) => [int(1, 3), int(2, 3), int(2, 3), int(1, 4)],
      ([x, y, z, extra]) => {
        const amount = 20 * x + 10 * y + 5 * z + extra;
        return {
          explanation: {
            id: `Jumlah koin 20 yang muat adalah ${Math.floor(amount / 20)}, tetapi stoknya hanya ${x}, jadi \`Math.min\` memilih ${x}. Hal yang sama terjadi pada koin 10. Sisa ${extra} tidak bisa dibayar karena tidak ada koin yang lebih kecil dari 5.`,
            en: `${Math.floor(amount / 20)} coins of 20 would fit, but only ${x} are in stock, so \`Math.min\` picks ${x}. The same happens with the 10. The remaining ${extra} cannot be paid because no coin is smaller than 5.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] coins = {20, 10, 5};
    int[] stock = {${x}, ${y}, ${z}};
    int rest = ${amount};
    for (int i = 0; i < coins.length; i++) {
        int used = Math.min(rest / coins[i], stock[i]);
        rest -= used * coins[i];
        IO.println(coins[i] + " x " + used);
    }
    IO.println("left " + rest);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-greedy-1-flip-signs",
    prompt: {
      id: "Program ini harus membalik tanda tepat k kali agar jumlah elemen sebesar mungkin. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This program must flip a sign exactly k times so that the sum of the elements is as large as possible. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [1, 8, 12, 3],
      (int) => [int(1, 2), int(6, 9), int(10, 12), int(3, 5)],
      ([c, a, d, b]) => ({
        explanation: {
          id: `Dua angka paling negatif dibalik dulu karena tambahannya paling besar. Masih ada 1 balikan yang wajib dipakai. Setelah diurutkan lagi, angka terkecil adalah ${c}, jadi dialah yang dikorbankan menjadi -${c}.`,
          en: `The two most negative numbers are flipped first because they gain the most. One flip is still required. After sorting again the smallest number is ${c}, so that one is given up and becomes -${c}.`,
        },
        task: {
          type: "trace",
          code: `void main() {
    int[] nums = {${d}, -${a}, ${c}, -${b}};
    Arrays.sort(nums);
    int k = 3;
    for (int i = 0; i < nums.length; i++) {
        if (k > 0 && nums[i] < 0) {
            nums[i] = -nums[i];
            k--;
        }
    }
    Arrays.sort(nums);
    if (k % 2 == 1) {
        nums[0] = -nums[0];
    }
}`,
          checkpoints: [
            { line: 8, visit: 2, variables: ["k", "nums"] },
            { line: 13, visit: 1, variables: ["k", "nums"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-greedy-1-cookies",
    prompt: {
      id: "Setiap anak mau satu kue yang ukurannya minimal sebesar angka di greed. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Every child wants one cookie at least as large as their number in greed. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Kue dicoba dari yang terkecil untuk anak yang permintaannya paling kecil. Kue 3 terlalu kecil. Kue 6 untuk anak yang minta 5 dan kue 7 untuk yang minta 7. Kue 8 terlalu kecil untuk yang minta 9, jadi anak itu mendapat kue 10. Dengan begitu kue besar tidak terbuang untuk anak yang mudah puas.",
      en: "Cookies are tried from the smallest for the child who asks the least. Cookie 3 is too small. Cookie 6 goes to the child who wants 5 and cookie 7 to the one who wants 7. Cookie 8 is too small for the one who wants 9, so that child gets cookie 10. This way large cookies are not wasted on children who are easy to please.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[] greed = {7, 9, 5};
    int[] cookies = {8, 3, 10, 7, 6};
    Arrays.sort(greed);
    Arrays.sort(cookies);
    int child = 0;
    for (int size : cookies) {
        if (child < greed.length && size >= greed[child]) {
            child++;
        }
    }
    IO.println(child);
}`,
      checkpoints: [
        { line: 9, visit: 2, variables: ["size", "child"] },
        { line: 9, visit: 3, variables: ["size", "child"] },
      ],
    },
  },
  {
    ...base,
    id: "java-greedy-1-waiting-time",
    prompt: {
      id: "Satu mesin mengerjakan tiga tugas satu per satu, dengan durasi 7, 2, dan 3. Waktu tunggu sebuah tugas adalah lamanya sampai tugas itu mulai. Berapa total waktu tunggu jika dikerjakan sesuai urutan itu, dan berapa total paling kecil yang mungkin?",
      en: "One machine runs three tasks one by one, lasting 7, 2 and 3. The waiting time of a task is how long it takes until it starts. What is the total waiting time in that order, and what is the smallest total possible?",
    },
    choices: [
      {
        prompt: { id: "Sesuai urutan 7, 2, 3", en: "In the order 7, 2, 3" },
        options: [
          { id: "12", en: "12" },
          { id: "28", en: "28" },
          { id: "16", en: "16" },
        ],
      },
      {
        prompt: { id: "Total paling kecil", en: "Smallest total" },
        options: [
          { id: "7", en: "7" },
          { id: "12", en: "12" },
          { id: "19", en: "19" },
        ],
      },
    ],
    explanation: {
      id: "Urutan 7, 2, 3 memberi 0 + 7 + 9 = 16. Tugas terpendek dulu (2, 3, 7) memberi 0 + 2 + 5 = 7. Durasi tugas pertama ditunggu oleh semua tugas sesudahnya, jadi yang pendek harus di depan.",
      en: "The order 7, 2, 3 gives 0 + 7 + 9 = 16. Shortest first (2, 3, 7) gives 0 + 2 + 5 = 7. Every later task waits for the duration of the first one, so short tasks go first.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "java-greedy-1-which-key",
    prompt: {
      id: "Tas memuat 8 kg dan barang boleh diambil sebagian. X bernilai 48 (8 kg), Y bernilai 36 (4 kg), Z bernilai 28 (4 kg). Berapa nilai yang didapat oleh dua aturan greedy ini?",
      en: "A bag holds 8 kg and items may be taken in part. X is worth 48 (8 kg), Y is worth 36 (4 kg), Z is worth 28 (4 kg). What value do these two greedy rules get?",
    },
    choices: [
      {
        prompt: { id: "Nilai barang tertinggi dulu", en: "Highest item value first" },
        options: [
          { id: "64", en: "64" },
          { id: "84", en: "84" },
          { id: "48", en: "48" },
        ],
      },
      {
        prompt: { id: "Nilai per kg tertinggi dulu", en: "Highest value per kg first" },
        options: [
          { id: "48", en: "48" },
          { id: "64", en: "64" },
          { id: "112", en: "112" },
        ],
      },
    ],
    explanation: {
      id: "X bernilai paling besar, tetapi memenuhi tas dan hanya memberi 6 per kg. Aturan per kg mengambil Y (9 per kg) dan Z (7 per kg), jadi 64. Aturan greedy bergantung pada ukuran yang dipakai untuk mengurutkan.",
      en: "X is worth the most, but it fills the bag and gives only 6 per kg. The per kg rule takes Y (9 per kg) and Z (7 per kg), so 64. A greedy rule depends on the measure you sort by.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "java-greedy-1-boats",
    prompt: {
      id: "Setiap perahu memuat paling banyak 2 orang dengan total berat paling banyak limit. Ada paling banyak 100 orang, dan setiap berat di weights bulat dari 1 sampai limit, dengan limit paling besar 1000. Tulis fewestBoats(weights, limit) yang mengembalikan banyaknya perahu paling sedikit untuk membawa semua orang. Array kosong menghasilkan 0.",
      en: "Each boat carries at most 2 people with a total weight of at most limit. There are at most 100 people, and every weight in weights is a whole number from 1 to limit, with limit at most 1000. Write fewestBoats(weights, limit), which returns the smallest number of boats that carries everyone. An empty array gives 0.",
    },
    starter: `int fewestBoats(int[] weights, int limit) {
    return 0;
}`,
    solution: `int fewestBoats(int[] weights, int limit) {
    int[] sorted = weights.clone();
    Arrays.sort(sorted);
    int light = 0;
    int heavy = sorted.length - 1;
    int boats = 0;
    while (light <= heavy) {
        if (light < heavy && sorted[light] + sorted[heavy] <= limit) light++;
        heavy--;
        boats++;
    }
    return boats;
}`,
    explanation: {
      id: "Urutkan, lalu orang terberat selalu naik. Ajak orang paling ringan jika muat. Jika yang paling ringan saja tidak muat, tidak ada orang lain yang muat. Memasangkan orang yang bersebelahan setelah diurutkan sering membuang perahu.",
      en: "Sort, then the heaviest person always boards. Add the lightest person if they fit. If even the lightest does not fit, nobody else does. Pairing neighbors after sorting often wastes boats.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestBoats(new int[]{3, 4, 5, 6}, 9)", expected: "2" },
        { call: "fewestBoats(new int[]{7, 9, 7, 8}, 9)", expected: "4" },
        { call: "fewestBoats(new int[]{}, 5)", expected: "0", hidden: true },
        { call: "fewestBoats(new int[]{6}, 6)", expected: "1", hidden: true },
        { call: "fewestBoats(new int[]{4, 4, 4}, 8)", expected: "2", hidden: true },
        { call: "fewestBoats(new int[]{8, 2, 8, 2, 8}, 10)", expected: "3", hidden: true },
        { call: "fewestBoats(new int[]{6, 4, 3, 5}, 9)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-greedy-1-pairing-bug",
    prompt: {
      id: "prices dan counts sama panjang (paling banyak 100), berisi angka bulat dari 0 sampai 1000. Setiap jumlah barang dipasangkan dengan tepat satu harga, dan bestTotal harus mengembalikan total harga × jumlah yang sebesar mungkin. Array kosong menghasilkan 0. Kode ini salah. Cari dan perbaiki.",
      en: "prices and counts have the same length (at most 100) and hold whole numbers from 0 to 1000. Every count is matched with exactly one price, and bestTotal must return the largest possible total of price × count. Empty arrays give 0. This code is wrong. Find and fix the bug.",
    },
    starter: `int bestTotal(int[] prices, int[] counts) {
    int[] p = prices.clone();
    int[] c = counts.clone();
    Arrays.sort(p);
    Arrays.sort(c);
    int total = 0;
    for (int i = 0; i < p.length; i++) total += p[i] * c[c.length - 1 - i];
    return total;
}`,
    solution: `int bestTotal(int[] prices, int[] counts) {
    int[] p = prices.clone();
    int[] c = counts.clone();
    Arrays.sort(p);
    Arrays.sort(c);
    int total = 0;
    for (int i = 0; i < p.length; i++) total += p[i] * c[i];
    return total;
}`,
    explanation: {
      id: "Harga terbesar harus bertemu jumlah terbesar, jadi kedua array dibaca ke arah yang sama. Kalau dua pasangan bersilangan, menukarnya tidak pernah mengurangi total. Itu exchange argument untuk aturan ini.",
      en: "The largest price must meet the largest count, so both arrays are read in the same direction. If two pairs are crossed, swapping them never lowers the total. That is the exchange argument for this rule.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestTotal(new int[]{7, 3, 4}, new int[]{2, 6, 3})", expected: "60" },
        { call: "bestTotal(new int[]{6}, new int[]{4})", expected: "24" },
        { call: "bestTotal(new int[]{}, new int[]{})", expected: "0", hidden: true },
        { call: "bestTotal(new int[]{3, 3}, new int[]{0, 8})", expected: "24", hidden: true },
        { call: "bestTotal(new int[]{8, 2, 2}, new int[]{2, 8, 2})", expected: "72", hidden: true },
      ],
    },
  },
];

export const greedy1: LevelContent = {
  lesson: {
    level: "greedy-1",
    sections: [
      {
        title: { id: "Pilih yang terbaik sekarang", en: "Take the best for now" },
        body: {
          id: "Bayangkan kasir yang menyiapkan uang kembalian. Ia mengambil pecahan terbesar yang masih muat, lalu mengulanginya untuk sisanya. Ia tidak pernah kembali mengubah pilihan.\n\nItulah greedy. Di setiap langkah, algoritma mengambil pilihan yang terlihat paling baik saat ini, memperbarui sisa masalah, lalu lanjut.\n\nCirinya sederhana dan cepat. Biasanya data diurutkan dulu, lalu dilewati sekali. Totalnya O(n log n) karena pengurutan.",
          en: "Picture a cashier preparing change. They take the largest note or coin that still fits, then repeat for the rest. They never go back to change a choice.\n\nThat is greedy. At every step the algorithm takes the choice that looks best right now, updates what is left of the problem, and moves on.\n\nIt is simple and fast. Usually you sort the data first and then pass over it once. The total is O(n log n) because of the sorting.",
        },
      },
      {
        title: { id: "Contoh trace: kembalian", en: "Worked trace: change" },
        body: {
          id: "Program membayar 39 dengan koin 20, 10, 5, dan 1.\n\nKoin 20 muat sekali, sisa 19. Koin 10 muat sekali, sisa 9. Koin 5 muat sekali, sisa 4. Koin 1 dipakai empat kali, sisa 0.\n\nBaris 8 mencetak koin satu per satu, lalu baris 11 mencetak `7` sebagai jumlah koin.",
          en: "The program pays 39 with coins 20, 10, 5 and 1.\n\nThe 20 fits once, leaving 19. The 10 fits once, leaving 9. The 5 fits once, leaving 4. The 1 is used four times, leaving 0.\n\nLine 8 prints the coins one by one, then line 11 prints `7` as the number of coins.",
        },
        code: `void main() {
    int rest = 39;
    int used = 0;
    for (int coin : new int[]{20, 10, 5, 1}) {
        while (rest >= coin) {
            rest -= coin;
            used++;
            IO.println(coin);
        }
    }
    IO.println(used);
}`,
      },
      {
        title: { id: "Greedy tidak selalu benar", en: "Greedy is not always right" },
        body: {
          id: "Ganti koinnya menjadi 4, 3, dan 1, lalu bayar 6. Greedy mengambil 4, 1, 1. Jawaban terbaik adalah 3, 3. Satu contoh seperti ini sudah cukup untuk membuktikan sebuah aturan greedy salah.\n\nSebaliknya, mencoba beberapa contoh yang berhasil tidak membuktikan aturan itu benar. Kamu butuh alasan yang berlaku untuk semua input, biasanya dengan menunjukkan bahwa pilihan greedy bisa ditukar ke dalam jawaban optimal tanpa merugikan.\n\nBarang yang boleh dipecah cocok untuk greedy. Barang yang harus utuh sering tidak cocok, karena sisa ruang bisa terbuang.",
          en: "Change the coins to 4, 3 and 1, then pay 6. Greedy takes 4, 1, 1. The best answer is 3, 3. One example like this is enough to prove a greedy rule wrong.\n\nIn contrast, a few examples that work do not prove a rule right. You need a reason that holds for every input, usually by showing that the greedy choice can be swapped into an optimal answer without making it worse.\n\nItems that can be split suit greedy. Items that must stay whole often do not, because room can be left over.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tanyakan tiga hal sebelum memakai greedy. Apa yang dipilih di setiap langkah? Berdasarkan urutan apa? Kenapa pilihan itu tidak pernah merusak jawaban akhir? Coba cari contoh yang mematahkan aturanmu, terutama input kecil dengan nilai yang hampir sama. Kalau tidak bisa menjawab pertanyaan ketiga, mungkin kamu perlu cara lain yang memeriksa lebih banyak kemungkinan.\n\nContoh lain adalah membeli barang sebanyak mungkin dengan uang terbatas. Setiap barang dihitung satu, jadi yang termurah diambil lebih dulu. Begitu barang termurah berikutnya tidak muat, semua barang yang lebih mahal juga tidak muat, sehingga kamu boleh berhenti dengan `break`.\n\n`Arrays.sort(data)` mengubah array aslinya. Untuk urutan lain, berikan `Comparator`, misalnya `(a, b) -> Integer.compare(b[0], a[0])` untuk `int[][]` dari nilai pertama terbesar. Cara ini tidak berlaku untuk `int[]`.",
          en: "Ask three things before you use greedy. What do you pick at each step? By which order? Why does that pick never ruin the final answer? Try to find an example that breaks your rule, especially small inputs with values that are close together. If you cannot answer the third question, you may need another method that checks more possibilities.\n\nAnother example is buying as many items as possible with limited money. Every item counts as one, so the cheapest goes first. Once the next cheapest item does not fit, no more expensive item fits either, so you may stop with `break`.\n\n`Arrays.sort(data)` changes the original array. For another order, give a `Comparator`, for example `(a, b) -> Integer.compare(b[0], a[0])` for an `int[][]` from the largest first value. This does not work for an `int[]`.",
        },
      },
    ],
  },
  questions,
};

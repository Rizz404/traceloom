import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dynamic-programming-3" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const dynamicProgramming3: Question[] = [
  {
    ...base,
    id: "dynamic-programming-3-knapsack-trace",
    prompt: {
      id: "Setiap barang hanya boleh diambil sekali. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1, 2].",
      en: "Each item may be taken only once. Fill in the variables right after the given line has run. Write arrays like [0, 1, 2].",
    },
    explanation: {
      id: "cap berjalan turun, sehingga best[cap - weight] masih nilai sebelum barang ini dipakai. Barang pertama mengisi 3 mulai kapasitas 2. Barang kedua mengubah kapasitas 5 menjadi 3 + 4 = 7.",
      en: "cap goes downward, so best[cap - weight] still holds the value from before this item. The first item fills 3 from capacity 2 up. The second item turns capacity 5 into 3 + 4 = 7.",
    },
    task: {
      type: "trace",
      code: `const weights = [2, 3];
const values = [3, 4];
const best = [0, 0, 0, 0, 0, 0];
for (let i = 0; i < 2; i++) {
  for (let cap = 5; cap >= weights[i]; cap--) {
    best[cap] = Math.max(best[cap], best[cap - weights[i]] + values[i]);
  }
}`,
      checkpoints: [
        { line: 6, visit: 4, variables: ["cap", "best"] },
        { line: 6, visit: 5, variables: ["cap", "best"] },
        { line: 6, visit: 7, variables: ["cap", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-direction",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Saat cap naik, best[2] yang baru diisi dipakai lagi oleh best[4], jadi barang itu terambil dua kali. Saat cap turun, best[cap - 2] masih nilai lama, jadi barang hanya terambil sekali.",
      en: "When cap goes up, the freshly filled best[2] is used again by best[4], so the item is taken twice. When cap goes down, best[cap - 2] is still the old value, so the item is taken only once.",
    },
    task: {
      type: "output",
      code: `const up = [0, 0, 0, 0, 0];
for (let cap = 2; cap <= 4; cap++) {
  up[cap] = Math.max(up[cap], up[cap - 2] + 3);
}
const down = [0, 0, 0, 0, 0];
for (let cap = 4; cap >= 2; cap--) {
  down[cap] = Math.max(down[cap], down[cap - 2] + 3);
}
console.log(up.join(" "));
console.log(down.join(" "));`,
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-common",
    prompt: {
      id: "dp[i][j] adalah panjang common subsequence terpanjang dari i karakter pertama teks A dan j karakter pertama teks B. Subsequence boleh melompati karakter tetapi urutannya tetap.",
      en: "dp[i][j] is the length of the longest common subsequence of the first i characters of text A and the first j characters of text B. A subsequence may skip characters but keeps their order.",
    },
    choices: [
      {
        prompt: { id: "Panjangnya untuk \"garden\" dan \"grain\"", en: "The length for \"garden\" and \"grain\"" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
      {
        prompt: {
          id: "dp[i][j] saat karakter terakhir keduanya berbeda",
          en: "dp[i][j] when the two last characters differ",
        },
        options: [
          { id: "dp[i - 1][j - 1] + 1", en: "dp[i - 1][j - 1] + 1" },
          { id: "0", en: "0" },
          { id: "max(dp[i - 1][j], dp[i][j - 1])", en: "max(dp[i - 1][j], dp[i][j - 1])" },
        ],
      },
    ],
    explanation: {
      id: "Contoh subsequence terpanjang adalah \"grn\" atau \"gan\", panjangnya 3. Jika karakter terakhir berbeda, salah satunya tidak dipakai, jadi ambil yang terbaik dari dua pilihan itu. Nilai 0 hanya berlaku untuk substring yang harus bersambung.",
      en: "Longest examples are \"grn\" or \"gan\", of length 3. When the last characters differ, one of them is unused, so take the better of those two options. A value of 0 applies only to substrings, which must be contiguous.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "dynamic-programming-3-fewest-coins",
    prompt: {
      id: "fewestCoins(coins, amount) harus mengembalikan jumlah koin paling sedikit yang totalnya tepat amount, atau -1 jika tidak bisa. Setiap jenis koin boleh dipakai berkali-kali. Nilai koin bulat positif, coins boleh kosong, dan 0 ≤ amount ≤ 300. Waktunya harus O(amount × jumlah jenis koin).",
      en: "fewestCoins(coins, amount) must return the smallest number of coins that add up to exactly amount, or -1 when impossible. Each coin value may be used many times. Coin values are positive integers, coins may be empty, and 0 ≤ amount ≤ 300. It must run in O(amount × number of coin values).",
    },
    starter: `function fewestCoins(coins: number[], amount: number): number {
  let left = amount;
  let used = 0;
  for (const coin of [...coins].sort((a, b) => b - a)) {
    while (left >= coin) {
      left -= coin;
      used++;
    }
  }
  return left === 0 ? used : -1;
}`,
    solution: `function fewestCoins(coins: number[], amount: number): number {
  const dp = [0];
  for (let total = 1; total <= amount; total++) {
    let best = Infinity;
    for (const coin of coins) {
      if (coin <= total) best = Math.min(best, dp[total - coin] + 1);
    }
    dp.push(best);
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
    explanation: {
      id: "Serakah mengambil koin terbesar lebih dulu bisa salah, misalnya 6 dari 4, 3, 1. dp[total] mencoba setiap koin sebagai koin terakhir dan mengambil yang paling hemat.",
      en: "Greedily taking the largest coin first can be wrong, for example 6 from 4, 3, 1. dp[total] tries every coin as the last one and keeps the cheapest.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestCoins([1, 3, 4], 6)", expected: "2" },
        { call: "fewestCoins([5], 3)", expected: "-1" },
        { call: "fewestCoins([2], 0)", expected: "0", hidden: true },
        { call: "fewestCoins([], 4)", expected: "-1", hidden: true },
        { call: "fewestCoins([7, 10, 1], 14)", expected: "2", hidden: true },
        { call: "fewestCoins([2, 5, 9], 300)", expected: "35", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-knapsack-cost",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 5, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 5, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada n barang, dan tiap barang memeriksa 2n kapasitas. Totalnya 2n^2. Biaya knapsack bergantung pada jumlah barang kali kapasitas, dan di sini kapasitas ikut tumbuh bersama n.",
      en: "There are n items and each one checks 2n capacities. The total is 2n^2. Knapsack cost is items times capacity, and here the capacity grows with n.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const best: number[] = Array(2 * n + 1).fill(0);
  for (let item = 0; item < n; item++) {
    for (let cap = 2 * n; cap >= 1; cap--) {
      console.log(item, cap);
      best[cap] = Math.max(best[cap], best[cap - 1] + 1);
    }
  }
}`,
      call: "work(n)",
      n: 5,
      formula: "2n^2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-increasing",
    version: 2,
    prompt: {
      id: "longestRise(xs) harus mengembalikan panjang subsequence terpanjang yang naik tegas (setiap nilai lebih besar dari sebelumnya). Elemennya tidak perlu bersebelahan. xs boleh kosong. Waktunya harus O(n²) atau lebih baik.",
      en: "longestRise(xs) must return the length of the longest strictly increasing subsequence (each value larger than the one before). The elements need not be adjacent. xs may be empty. It must run in O(n²) or better.",
    },
    starter: `function longestRise(xs: number[]): number {
  let best = 0;
  let run = 0;
  for (let i = 0; i < xs.length; i++) {
    run = i > 0 && xs[i] > xs[i - 1] ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
}`,
    solution: `function longestRise(xs: number[]): number {
  const dp: number[] = [];
  let best = 0;
  for (let i = 0; i < xs.length; i++) {
    dp.push(1);
    for (let j = 0; j < i; j++) {
      if (xs[j] < xs[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
    best = Math.max(best, dp[i]);
  }
  return best;
}`,
    explanation: {
      id: "dp[i] adalah panjang terbaik yang berakhir di xs[i]. Ia melanjutkan yang terbaik dari semua elemen sebelumnya yang lebih kecil. Kode awal hanya menghitung deretan yang bersebelahan.",
      en: "dp[i] is the best length ending at xs[i]. It extends the best one among all smaller earlier elements. The starting code only counts adjacent runs.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestRise([3, 1, 4, 2, 5])", expected: "3" },
        { call: "longestRise([5, 4, 3])", expected: "1" },
        { call: "longestRise([])", expected: "0", hidden: true },
        { call: "longestRise([2, 2, 2])", expected: "1", hidden: true },
        { call: "longestRise([-5, -1, -3, 0])", expected: "3", hidden: true },
        { call: "longestRise([10, 1, 2, 3])", expected: "3", hidden: true },
        { call: "longestRise(Array.from({ length: 40 }, (_, i) => i))", expected: "40", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-zero-start",
    prompt: {
      id: "Program ini seharusnya mencetak jumlah koin paling sedikit untuk membentuk 11 dari koin 3 dan 5. Tiap koin boleh dipakai berkali-kali.",
      en: "This program should print the fewest coins that make 11 from coins of 3 and 5. Each coin may be used many times.",
    },
    code: `const coins = [3, 5];
const amount = 11;
const dp: number[] = Array(amount + 1).fill(0);
for (let total = 1; total <= amount; total++) {
  for (const coin of coins) {
    if (coin <= total) dp[total] = Math.min(dp[total], dp[total - coin] + 1);
  }
}
console.log(dp[amount]);`,
    choices: [
      {
        prompt: { id: "Apa yang dicetak?", en: "What does it print?" },
        options: [
          { id: "3", en: "3" },
          { id: "0", en: "0" },
          { id: "1", en: "1" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang benar", en: "The right fix" },
        options: [
          { id: "jalankan total dari amount turun ke 1", en: "run total from amount down to 1" },
          { id: "isi dp[0] dengan 1", en: "set dp[0] to 1" },
          { id: "isi sel 1 sampai amount dengan amount + 1", en: "fill cells 1 to amount with amount + 1" },
        ],
      },
    ],
    explanation: {
      id: "Semua sel mulai dari 0, dan 0 selalu lebih kecil daripada dp[total - coin] + 1, jadi tidak ada sel yang berubah. Untuk minimum, sel yang belum punya jawaban harus mulai dari nilai besar. amount + 1 cukup besar, karena jawaban yang sah paling banyak memakai amount koin. Setelah diperbaiki hasilnya 3 (5 + 3 + 3).",
      en: "Every cell starts at 0, and 0 is always smaller than dp[total - coin] + 1, so no cell ever changes. For a minimum, a cell without an answer must start at a large value. amount + 1 is large enough, because a real answer uses at most amount coins. After the fix the result is 3 (5 + 3 + 3).",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "dynamic-programming-3-exact-fill",
    prompt: predict,
    ...varying(
      [3, 5],
      (int) => {
        const a = int(2, 9);
        return [a, a + int(1, 9)];
      },
      ([a, b]) => ({
        explanation: {
          id: `atMost[c] boleh menyisakan ruang kosong, sedangkan exact[c] hanya untuk berat yang pas c. Tanda -1 berarti mustahil dan tidak boleh disambung. Dengan berat 2 dan 3, hanya 0, 2, 3, dan 5 yang bisa pas. Maka exact[6] tetap -1 walaupun atMost[6] bernilai ${a + b}.`,
          en: `atMost[c] may leave empty space, while exact[c] is only for a weight of exactly c. The mark -1 means impossible and must not be extended. With weights 2 and 3, only 0, 2, 3 and 5 can be filled exactly. So exact[6] stays -1 even though atMost[6] is ${a + b}.`,
        },
        task: {
          type: "output",
          code: `const items = [[2, ${a}], [3, ${b}]];
const atMost = [0, 0, 0, 0, 0, 0, 0];
const exact = [0, -1, -1, -1, -1, -1, -1];
for (const [w, v] of items) {
  for (let c = 6; c >= w; c--) {
    atMost[c] = Math.max(atMost[c], atMost[c - w] + v);
    if (exact[c - w] >= 0) exact[c] = Math.max(exact[c], exact[c - w] + v);
  }
}
console.log(atMost.join(" "));
console.log(exact.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "dynamic-programming-3-orders",
    prompt: predict,
    ...varying(
      [2, 3, 5],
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
            code: `const coins = [1, ${x}, ${y}];
const first = [1];
const second = [1];
for (let t = 1; t <= ${total}; t++) {
  first[t] = 0;
  second[t] = 0;
}
for (const coin of coins) {
  for (let t = coin; t <= ${total}; t++) first[t] += first[t - coin];
}
for (let t = 1; t <= ${total}; t++) {
  for (const coin of coins) if (coin <= t) second[t] += second[t - coin];
}
console.log(first[${total}]);
console.log(second[${total}]);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "dynamic-programming-3-common-trace",
    prompt: {
      id: "dp[i][j] adalah panjang common subsequence terpanjang dari i karakter pertama a dan j karakter pertama b. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis tabel seperti [[0, 0], [0, 1]].",
      en: "dp[i][j] is the length of the longest common subsequence of the first i characters of a and the first j of b. Fill in the variables right after the given line has run. Write tables like [[0, 0], [0, 1]].",
    },
    explanation: {
      id: "Saat karakternya sama, sel mengambil diagonal kiri atas lalu tambah 1. Saat berbeda, sel menyalin yang lebih besar dari atas atau kiri. Baris tabel akhirnya 0 0 0 0, lalu 0 0 0 1, lalu 0 1 1 1, lalu 0 1 2 2.",
      en: "When the characters match, a cell takes the upper left diagonal plus 1. When they differ, it copies the larger of above and left. The final rows are 0 0 0 0, then 0 0 0 1, then 0 1 1 1, then 0 1 2 2.",
    },
    task: {
      type: "trace",
      code: `const a = "tea";
const b = "eat";
const dp = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    const same = a[i - 1] === b[j - 1];
    dp[i][j] = same ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  }
}`,
      checkpoints: [
        { line: 7, visit: 3, variables: ["i", "j", "dp"] },
        { line: 7, visit: 5, variables: ["i", "j", "dp"] },
        { line: 7, visit: 8, variables: ["i", "j", "dp"] },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-which-items",
    prompt: predict,
    ...varying(
      [4, 5, 7],
      (int) => {
        const a = int(3, 6);
        const b = a + int(1, 3);
        return [a, b, b + int(1, a - 1)];
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Baris rows[i] berisi nilai terbaik memakai i barang pertama. Jika rows[i][left] berbeda dari baris di atasnya, barang i - 1 pasti diambil, lalu left berkurang sebesar beratnya. Di sini barang 0 dan 1 bernilai ${a + b}, lebih besar daripada barang 2 yang bernilai ${c}, jadi barang 2 dilewati walaupun nilainya paling besar sendirian.`,
          en: `Row rows[i] holds the best values using the first i items. If rows[i][left] differs from the row above, item i - 1 must have been taken, and left shrinks by its weight. Here items 0 and 1 are worth ${a + b}, more than the ${c} of item 2, so item 2 is skipped although it has the largest value on its own.`,
        },
        task: {
          type: "output",
          code: `const weights = [3, 4, 5];
const values = [${a}, ${b}, ${c}];
const rows = [[0, 0, 0, 0, 0, 0, 0, 0]];
for (let i = 0; i < 3; i++) {
  const row = [...rows[i]];
  for (let cap = weights[i]; cap <= 7; cap++) {
    row[cap] = Math.max(row[cap], rows[i][cap - weights[i]] + values[i]);
  }
  rows.push(row);
}
let left = 7;
for (let i = 3; i >= 1; i--) {
  if (rows[i][left] !== rows[i - 1][left]) {
    console.log(i - 1);
    left -= weights[i - 1];
  }
}
console.log(rows[3][7]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "dynamic-programming-3-item-limit",
    prompt: {
      id: "Knapsack biasa (tiap barang sekali) mendapat aturan baru: tas hanya boleh berisi paling banyak K barang. Ada n barang dan kapasitas C.",
      en: "A normal knapsack (each item once) gets a new rule: the bag may hold at most K items. There are n items and the capacity is C.",
    },
    choices: [
      {
        prompt: { id: "State yang cukup (setelah memproses beberapa barang)", en: "A state that is enough (after some items are processed)" },
        options: [
          { id: "best[cap] saja", en: "best[cap] only" },
          { id: "best[count] untuk jumlah barang saja", en: "best[count] for the number of items only" },
          { id: "best[cap][count]: kapasitas dan jumlah barang", en: "best[cap][count]: capacity and number of items" },
        ],
      },
      {
        prompt: { id: "Waktu untuk mengisi tabel itu", en: "Time to fill that table" },
        options: [
          { id: "O(n × C × K)", en: "O(n × C × K)" },
          { id: "O(n × C)", en: "O(n × C)" },
          { id: "O(n + C + K)", en: "O(n + C + K)" },
        ],
      },
    ],
    explanation: {
      id: "Dua isian dengan kapasitas sama bisa memakai jumlah barang yang berbeda, dan itu menentukan apakah barang berikutnya masih boleh masuk. Jadi keduanya harus ada di state. Tiap barang memperbarui sekitar C × K sel, sehingga totalnya O(n × C × K).",
      en: "Two fillings with the same capacity may use different numbers of items, and that decides whether the next item may still go in. So both belong in the state. Each item updates about C × K cells, so the total is O(n × C × K).",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "dynamic-programming-3-count-picks",
    prompt: {
      id: "ways[j] adalah banyaknya cara memilih j huruf pertama target, sesuai urutan, dari huruf word yang sudah dibaca. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 0, 0].",
      en: "ways[j] is the number of ways to pick the first j letters of target, in order, from the letters of word read so far. Fill in the variables right after the given line has run. Write arrays like [1, 0, 0].",
    },
    explanation: {
      id: "Saat huruf cocok, cara yang memakainya ditambahkan ke cara yang melewatinya: ways[j] += ways[j - 1]. Loop j turun agar satu huruf tidak dipakai dua kali. Setelah tiga huruf a, ways menjadi [1, 3, 3]: ada 3 pasangan.",
      en: "When a letter matches, the ways that use it are added to the ways that skip it: ways[j] += ways[j - 1]. The loop over j goes down so one letter is not used twice. After three letters a, ways is [1, 3, 3]: there are 3 pairs.",
    },
    task: {
      type: "trace",
      code: `const word = "abaa";
const target = "aa";
const ways = [1, 0, 0];
for (let i = 0; i < word.length; i++) {
  for (let j = 2; j >= 1; j--) {
    if (word[i] === target[j - 1]) {
      ways[j] += ways[j - 1];
    }
  }
}`,
      checkpoints: [
        { line: 7, visit: 3, variables: ["i", "j", "ways"] },
        { line: 7, visit: 5, variables: ["i", "j", "ways"] },
        { line: 7, visit: 6, variables: ["i", "j", "ways"] },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-equal-split",
    prompt: {
      id: "canSplit(nums) harus mengembalikan true jika semua angka bisa dibagi ke dua kelompok dengan total yang sama, setiap angka masuk tepat satu kelompok. Array kosong hasilnya true. Ada paling banyak 50 angka bulat dari 1 sampai 50. Waktunya harus O(banyak angka × total).",
      en: "canSplit(nums) must return true when all numbers can be divided into two groups with the same total, each number going into exactly one group. An empty array gives true. There are at most 50 whole numbers from 1 to 50. It must run in O(count of numbers × total).",
    },
    starter: `function canSplit(nums: number[]): boolean {
  return false;
}`,
    solution: `function canSplit(nums: number[]): boolean {
  let total = 0;
  for (const x of nums) total += x;
  if (total % 2 !== 0) return false;
  const half = total / 2;
  const can = [true];
  for (let s = 1; s <= half; s++) can.push(false);
  for (const x of nums) {
    for (let s = half; s >= x; s--) {
      if (can[s - x]) can[s] = true;
    }
  }
  return can[half];
}`,
    explanation: {
      id: "Total harus genap, lalu cukup cari satu kelompok bertotal setengahnya. can[s] berarti total s bisa dibuat, dan s berjalan turun agar tiap angka dipakai sekali. Membagi angka dari yang terbesar ke kelompok yang lebih ringan bisa gagal.",
      en: "The total must be even, and then one group with half of it is enough. can[s] means the total s can be made, and s goes downward so each number is used once. Handing out numbers from the largest to the lighter group can fail.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canSplit([1, 5, 11, 5])", expected: "true" },
        { call: "canSplit([3, 3, 2, 2, 2])", expected: "true" },
        { call: "canSplit([1, 2, 5])", expected: "false" },
        { call: "canSplit([])", expected: "true", hidden: true },
        { call: "canSplit([7])", expected: "false", hidden: true },
        { call: "canSplit([5, 4, 4, 3, 2, 2])", expected: "true", hidden: true },
        { call: "canSplit(Array(41).fill(2))", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-rod",
    prompt: {
      id: "Sebatang logam sepanjang length dipotong menjadi potongan bulat. prices[i] adalah harga potongan sepanjang i + 1, dan satu panjang boleh dijual berkali-kali. bestPrice(prices, length) harus mengembalikan total harga terbesar. prices punya 1 sampai 10 harga dari 0 sampai 1000, dan 0 ≤ length ≤ 60. Untuk length 0 hasilnya 0. Waktunya harus O(length × banyak harga). Kode awal salah untuk sebagian input. Perbaiki.",
      en: "A metal rod of the given length is cut into whole pieces. prices[i] is the price of a piece of length i + 1, and one length may be sold many times. bestPrice(prices, length) must return the largest total price. prices has 1 to 10 prices from 0 to 1000, and 0 ≤ length ≤ 60. For length 0 the result is 0. It must run in O(length × number of prices). The starting code is wrong for some inputs. Fix it.",
    },
    starter: `function bestPrice(prices: number[], length: number): number {
  let left = length;
  let total = 0;
  while (left > 0) {
    let pick = 1;
    for (let size = 2; size <= prices.length && size <= left; size++) {
      if (prices[size - 1] * pick > prices[pick - 1] * size) pick = size;
    }
    total += prices[pick - 1];
    left -= pick;
  }
  return total;
}`,
    solution: `function bestPrice(prices: number[], length: number): number {
  const best = [0];
  for (let n = 1; n <= length; n++) {
    let top = 0;
    for (let size = 1; size <= prices.length && size <= n; size++) {
      top = Math.max(top, best[n - size] + prices[size - 1]);
    }
    best.push(top);
  }
  return best[length];
}`,
    explanation: {
      id: "Kode awal greedy: ia selalu memotong ukuran dengan harga per panjang tertinggi, lalu sisanya bisa bernilai rendah. best[n] mencoba setiap ukuran sebagai potongan terakhir dan menambahkan best[n - size]. Karena ukuran boleh berulang, tiap panjang boleh memakai semua ukuran.",
      en: "The starting code is greedy: it always cuts the size with the highest price per length, and the rest may then be worth little. best[n] tries every size as the last piece and adds best[n - size]. Sizes may repeat, so every length may use all of them.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestPrice([1, 5, 8, 9], 4)", expected: "10" },
        { call: "bestPrice([2, 5], 4)", expected: "10" },
        { call: "bestPrice([1], 0)", expected: "0", hidden: true },
        { call: "bestPrice([4], 3)", expected: "12", hidden: true },
        { call: "bestPrice([1, 10, 16], 4)", expected: "20", hidden: true },
        { call: "bestPrice([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 60)", expected: "60", hidden: true },
      ],
    },
  },
];

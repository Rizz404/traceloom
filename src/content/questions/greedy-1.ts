import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "greedy-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const greedy1: Question[] = [
  {
    ...base,
    id: "greedy-1-coins",
    prompt: predict,
    explanation: {
      id: "Greedy mengambil koin terbesar sebanyak mungkin, lalu pindah ke koin berikutnya. 68 = 2×25 + 1×10 + 1×5 + 3×1. Ingat bahwa rest berkurang setiap kali sebuah jenis koin selesai dipakai.",
      en: "Greedy takes as many of the largest coin as it can, then moves to the next coin. 68 = 2×25 + 1×10 + 1×5 + 3×1. Remember that rest goes down after each coin type is used.",
    },
    task: {
      type: "output",
      code: `let rest = 68;
for (const coin of [25, 10, 5, 1]) {
  const count = Math.floor(rest / coin);
  console.log(coin, count);
  rest -= count * coin;
}`,
    },
  },
  {
    ...base,
    id: "greedy-1-counterexample",
    prompt: {
      id: "Koin yang tersedia bernilai 4, 3, dan 1, masing-masing tanpa batas. Untuk jumlah 6, greedy selalu mengambil koin terbesar yang masih muat. Berapa koin yang dipakai greedy, dan berapa koin paling sedikit yang mungkin?",
      en: "The coins are worth 4, 3 and 1, each without limit. For the amount 6, greedy always takes the largest coin that still fits. How many coins does greedy use, and what is the fewest possible?",
    },
    choices: [
      {
        prompt: { id: "Greedy dan paling sedikit", en: "Greedy and fewest" },
        options: [
          { id: "Greedy 2, paling sedikit 2", en: "Greedy 2, fewest 2" },
          { id: "Greedy 3, paling sedikit 2", en: "Greedy 3, fewest 2" },
          { id: "Greedy 3, paling sedikit 3", en: "Greedy 3, fewest 3" },
          { id: "Greedy 6, paling sedikit 2", en: "Greedy 6, fewest 2" },
        ],
      },
    ],
    explanation: {
      id: "Greedy mengambil 4, lalu 1 dan 1, jadi 3 koin. Padahal 3 + 3 hanya 2 koin. Pilihan yang terbaik saat ini tidak selalu menghasilkan jawaban terbaik secara keseluruhan.",
      en: "Greedy takes 4, then 1 and 1, so 3 coins. But 3 + 3 is only 2 coins. The best choice right now does not always lead to the best answer overall.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "greedy-1-cheapest",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setelah diurutkan, harga menjadi 2, 3, 5, 8. Tiga barang pertama menghabiskan 10, menyisakan 1. Barang berharga 8 tidak muat, dan break menghentikan loop.",
      en: "After sorting, the prices are 2, 3, 5, 8. The first three items cost 10 and leave 1. The item priced 8 does not fit, and break ends the loop.",
    },
    task: {
      type: "trace",
      code: `const prices = [5, 2, 8, 3];
prices.sort((a, b) => a - b);
let money = 11;
let bought = 0;
for (const price of prices) {
  if (price > money) break;
  money -= price;
  bought++;
}
console.log(bought);`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["price", "money", "bought"] },
        { line: 8, visit: 3, variables: ["price", "money", "bought"] },
      ],
    },
  },
  {
    ...base,
    id: "greedy-1-ratio-fails",
    prompt: predict,
    explanation: {
      id: "Barang A punya nilai per berat tertinggi, jadi diambil dulu. Sisa kapasitas 4 tidak cukup untuk B atau C. Total 30, padahal B + C bernilai 40, sehingga greedy gagal saat barang harus diambil utuh.",
      en: "Item A has the highest value per weight, so it is taken first. The remaining capacity 4 is too small for B or C. The total is 30, while B + C are worth 40, so greedy fails when items must be taken whole.",
    },
    task: {
      type: "output",
      code: `const items = [
  { name: "B", weight: 5, value: 20 },
  { name: "A", weight: 6, value: 30 },
  { name: "C", weight: 5, value: 20 },
];
items.sort((x, y) => y.value / y.weight - x.value / x.weight);
let room = 10;
let total = 0;
for (const item of items) {
  if (item.weight > room) continue;
  console.log(item.name);
  room -= item.weight;
  total += item.value;
}
console.log(total, room);`,
    },
  },
  {
    ...base,
    id: "greedy-1-coin-cost",
    prompt: {
      id: "work(n) membayar jumlah n dengan koin 5 dan 1, koin terbesar dulu. Hitung hanya pemanggilan console.log(), yaitu satu per koin. Berapa jumlahnya untuk n = 13, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) pays the amount n with coins 5 and 1, largest coin first. Count only the console.log() calls, one per coin. How many are there for n = 13, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada floor(n / 5) koin 5 dan n - 5 × floor(n / 5) koin 1. Jumlahnya n - 4 × floor(n / 5). Nilainya naik turun, tetapi secara keseluruhan tumbuh linear, kira-kira n / 5.",
      en: "There are floor(n / 5) coins of 5 and n - 5 × floor(n / 5) coins of 1. The total is n - 4 × floor(n / 5). The value goes up and down, but overall it grows linearly, about n / 5.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  let rest = n;
  for (const coin of [5, 1]) {
    while (rest >= coin) {
      console.log("coin", coin);
      rest -= coin;
    }
  }
}`,
      call: "work(n)",
      n: 13,
      formula: "n-4*floor(n/5)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "greedy-1-fill-bag",
    version: 2,
    prompt: {
      id: "Sebuah tas memuat capacity kg. Setiap elemen goods adalah [hargaPerKg, kg], dengan angka bulat tidak negatif. Kamu boleh mengambil sebagian dari sebuah barang, dalam kg bulat. Tulis bestValue(goods, capacity) yang mengembalikan nilai total terbesar yang bisa dibawa. Tas boleh tidak penuh.",
      en: "A bag holds capacity kg. Every element of goods is [pricePerKg, kg], with whole numbers that are not negative. You may take part of an item, in whole kg. Write bestValue(goods, capacity), which returns the largest total value you can carry. The bag does not have to be full.",
    },
    starter: `function bestValue(goods: number[][], capacity: number): number {

}`,
    solution: `function bestValue(goods: number[][], capacity: number): number {
  const sorted = [...goods].sort((a, b) => b[0] - a[0]);
  let room = capacity;
  let total = 0;
  for (const [price, kg] of sorted) {
    const take = Math.min(kg, room);
    total += take * price;
    room -= take;
  }
  return total;
}`,
    explanation: {
      id: "Ambil harga per kg tertinggi lebih dulu. Karena barang boleh dipecah, menukar 1 kg murah dengan 1 kg mahal tidak pernah merugikan, jadi greedy di sini benar. Yang diurutkan adalah harga per kg, bukan berat.",
      en: "Take the highest price per kg first. Because items can be split, swapping 1 kg of a cheap one for 1 kg of an expensive one never hurts, so greedy is correct here. Sort by price per kg, not by weight.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestValue([[2, 5], [7, 3], [4, 4]], 6)", expected: "33" },
        { call: "bestValue([[3, 2]], 10)", expected: "6" },
        { call: "bestValue([], 5)", expected: "0", hidden: true },
        { call: "bestValue([[9, 4]], 0)", expected: "0", hidden: true },
        { call: "bestValue([[5, 2], [5, 2], [1, 9]], 5)", expected: "21", hidden: true },
        { call: "bestValue([[1, 1], [10, 0], [6, 8]], 3)", expected: "18", hidden: true },
        { call: "bestValue([[2, 20], [10, 1]], 1)", expected: "10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "greedy-1-skip-and-continue",
    prompt: predict,
    ...varying(
      [21, 16, 8, 3, 1],
      (int) => [int(20, 24), int(15, 18), int(7, 9), int(2, 3), int(0, 1)],
      ([big, mid, small, tiny, extra]) => ({
        explanation: {
          id: `Harga diperiksa dari yang termahal. ${big} muat, ${mid} tidak muat karena sisa uang hanya ${small + tiny + extra}, lalu continue melompatinya. Loop tidak berhenti, jadi ${small} dan ${tiny} masih dibeli. Kesalahan umum adalah berhenti di barang pertama yang tidak muat.`,
          en: `Prices are checked from the most expensive. ${big} fits, ${mid} does not because only ${small + tiny + extra} is left, so continue skips it. The loop does not stop, so ${small} and ${tiny} are still bought. A common mistake is to stop at the first item that does not fit.`,
        },
        task: {
          type: "output",
          code: `const prices = [${tiny}, ${mid}, ${big}, ${small}];
prices.sort((a, b) => b - a);
let money = ${big + small + tiny + extra};
for (const price of prices) {
  if (price > money) continue;
  money -= price;
  console.log(price);
}
console.log("left", money);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "greedy-1-largest-number",
    prompt: predict,
    ...varying(
      [3, 8, 1, 5],
      (int) => [int(3, 4), int(7, 9), int(1, 2), int(5, 6)],
      ([c, a, d, b]) => ({
        explanation: {
          id: `Setelah diurutkan menurun, angkanya ${a}, ${b}, ${c}, ${d}. Setiap putaran menggeser hasil satu tempat (dikali 10) lalu menambah digit. Digit terbesar menempati tempat ribuan, yang nilainya paling besar, jadi hasilnya ${a}${b}${c}${d}.`,
          en: `Sorted in descending order the digits are ${a}, ${b}, ${c}, ${d}. Every round shifts the result one place (times 10) and adds a digit. The largest digit gets the thousands place, which is worth the most, so the result is ${a}${b}${c}${d}.`,
        },
        task: {
          type: "output",
          code: `const digits = [${c}, ${a}, ${d}, ${b}];
digits.sort((x, y) => y - x);
let best = 0;
for (const digit of digits) {
  best = best * 10 + digit;
  console.log(best);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "greedy-1-limited-coins",
    prompt: predict,
    ...varying(
      [1, 2, 3, 4],
      (int) => [int(1, 3), int(2, 3), int(2, 3), int(1, 4)],
      ([x, y, z, extra]) => {
        const amount = 20 * x + 10 * y + 5 * z + extra;
        return {
          explanation: {
            id: `Jumlah koin 20 yang muat adalah ${Math.floor(amount / 20)}, tetapi stoknya hanya ${x}, jadi Math.min memilih ${x}. Hal yang sama terjadi pada koin 10. Sisa ${extra} tidak bisa dibayar karena tidak ada koin yang lebih kecil dari 5.`,
            en: `${Math.floor(amount / 20)} coins of 20 would fit, but only ${x} are in stock, so Math.min picks ${x}. The same happens with the 10. The remaining ${extra} cannot be paid because no coin is smaller than 5.`,
          },
          task: {
            type: "output",
            code: `const coins = [20, 10, 5];
const stock = [${x}, ${y}, ${z}];
let rest = ${amount};
for (let i = 0; i < coins.length; i++) {
  const used = Math.min(Math.floor(rest / coins[i]), stock[i]);
  rest -= used * coins[i];
  console.log(coins[i], used);
}
console.log("left", rest);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "greedy-1-flip-signs",
    prompt: {
      id: "Program ini harus membalik tanda tepat k kali agar jumlah elemen sebesar mungkin. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This program must flip a sign exactly k times so that the sum of the elements is as large as possible. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [1, 7, 11, 4],
      (int) => [int(1, 2), int(6, 9), int(10, 12), int(3, 5)],
      ([c, a, d, b]) => ({
        explanation: {
          id: `Dua angka paling negatif dibalik dulu karena tambahannya paling besar. Masih ada 1 balikan yang wajib dipakai. Setelah diurutkan lagi, angka terkecil adalah ${c}, jadi dialah yang dikorbankan menjadi -${c}.`,
          en: `The two most negative numbers are flipped first because they gain the most. One flip is still required. After sorting again the smallest number is ${c}, so that one is given up and becomes -${c}.`,
        },
        task: {
          type: "trace",
          code: `const nums = [${c}, -${a}, ${d}, -${b}];
nums.sort((x, y) => x - y);
let k = 3;
for (let i = 0; i < nums.length; i++) {
  if (k > 0 && nums[i] < 0) {
    nums[i] = -nums[i];
    k--;
  }
}
nums.sort((x, y) => x - y);
if (k % 2 === 1) {
  nums[0] = -nums[0];
}`,
          checkpoints: [
            { line: 7, visit: 2, variables: ["k", "nums"] },
            { line: 12, visit: 1, variables: ["k", "nums"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "greedy-1-cookies",
    prompt: {
      id: "Setiap anak mau satu kue yang ukurannya minimal sebesar angka di greed. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Every child wants one cookie at least as large as their number in greed. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Kue dicoba dari yang terkecil untuk anak yang permintaannya paling kecil. Kue 1 terlalu kecil. Kue 3 untuk anak yang minta 2 dan kue 4 untuk yang minta 4. Kue 5 terlalu kecil untuk yang minta 7, jadi anak itu mendapat kue 8. Dengan begitu kue besar tidak terbuang untuk anak yang mudah puas.",
      en: "Cookies are tried from the smallest for the child who asks the least. Cookie 1 is too small. Cookie 3 goes to the child who wants 2 and cookie 4 to the one who wants 4. Cookie 5 is too small for the one who wants 7, so that child gets cookie 8. This way large cookies are not wasted on children who are easy to please.",
    },
    task: {
      type: "trace",
      code: `const greed = [4, 7, 2];
const cookies = [5, 1, 8, 4, 3];
greed.sort((a, b) => a - b);
cookies.sort((a, b) => a - b);
let child = 0;
for (const size of cookies) {
  if (child < greed.length && size >= greed[child]) {
    child++;
  }
}
console.log(child);`,
      checkpoints: [
        { line: 8, visit: 2, variables: ["size", "child"] },
        { line: 8, visit: 3, variables: ["size", "child"] },
      ],
    },
  },
  {
    ...base,
    id: "greedy-1-waiting-time",
    prompt: {
      id: "Satu mesin mengerjakan tiga tugas satu per satu, dengan durasi 8, 1, dan 3. Waktu tunggu sebuah tugas adalah lamanya sampai tugas itu mulai. Berapa total waktu tunggu jika dikerjakan sesuai urutan itu, dan berapa total paling kecil yang mungkin?",
      en: "One machine runs three tasks one by one, lasting 8, 1 and 3. The waiting time of a task is how long it takes until it starts. What is the total waiting time in that order, and what is the smallest total possible?",
    },
    choices: [
      {
        prompt: { id: "Sesuai urutan 8, 1, 3", en: "In the order 8, 1, 3" },
        options: [
          { id: "12", en: "12" },
          { id: "17", en: "17" },
          { id: "29", en: "29" },
        ],
      },
      {
        prompt: { id: "Total paling kecil", en: "Smallest total" },
        options: [
          { id: "17", en: "17" },
          { id: "5", en: "5" },
          { id: "12", en: "12" },
        ],
      },
    ],
    explanation: {
      id: "Urutan 8, 1, 3 memberi 0 + 8 + 9 = 17. Tugas terpendek dulu (1, 3, 8) memberi 0 + 1 + 4 = 5. Durasi tugas pertama ditunggu oleh semua tugas sesudahnya, jadi yang pendek harus di depan.",
      en: "The order 8, 1, 3 gives 0 + 8 + 9 = 17. Shortest first (1, 3, 8) gives 0 + 1 + 4 = 5. Every later task waits for the duration of the first one, so short tasks go first.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "greedy-1-which-key",
    prompt: {
      id: "Tas memuat 10 kg dan barang boleh diambil sebagian. X bernilai 60 (10 kg), Y bernilai 50 (5 kg), Z bernilai 40 (5 kg). Berapa nilai yang didapat oleh dua aturan greedy ini?",
      en: "A bag holds 10 kg and items may be taken in part. X is worth 60 (10 kg), Y is worth 50 (5 kg), Z is worth 40 (5 kg). What value do these two greedy rules get?",
    },
    choices: [
      {
        prompt: { id: "Nilai barang tertinggi dulu", en: "Highest item value first" },
        options: [
          { id: "60", en: "60" },
          { id: "90", en: "90" },
          { id: "110", en: "110" },
        ],
      },
      {
        prompt: { id: "Nilai per kg tertinggi dulu", en: "Highest value per kg first" },
        options: [
          { id: "60", en: "60" },
          { id: "150", en: "150" },
          { id: "90", en: "90" },
        ],
      },
    ],
    explanation: {
      id: "X bernilai paling besar, tetapi memenuhi tas dan hanya memberi 6 per kg. Aturan per kg mengambil Y (10 per kg) dan Z (8 per kg), jadi 90. Aturan greedy bergantung pada ukuran yang dipakai untuk mengurutkan.",
      en: "X is worth the most, but it fills the bag and gives only 6 per kg. The per kg rule takes Y (10 per kg) and Z (8 per kg), so 90. A greedy rule depends on the measure you sort by.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "greedy-1-boats",
    prompt: {
      id: "Setiap perahu memuat paling banyak 2 orang dengan total berat paling banyak limit. Setiap berat di weights bulat positif dan tidak melebihi limit. Tulis fewestBoats(weights, limit) yang mengembalikan banyaknya perahu paling sedikit untuk membawa semua orang. Array kosong menghasilkan 0.",
      en: "Each boat carries at most 2 people with a total weight of at most limit. Every weight in weights is a positive whole number and not above limit. Write fewestBoats(weights, limit), which returns the smallest number of boats that carries everyone. An empty array gives 0.",
    },
    starter: `function fewestBoats(weights: number[], limit: number): number {

}`,
    solution: `function fewestBoats(weights: number[], limit: number): number {
  const sorted = [...weights].sort((a, b) => a - b);
  let light = 0;
  let heavy = sorted.length - 1;
  let boats = 0;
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
        { call: "fewestBoats([1, 2, 3, 4], 5)", expected: "2" },
        { call: "fewestBoats([3, 5, 3, 4], 5)", expected: "4" },
        { call: "fewestBoats([], 5)", expected: "0", hidden: true },
        { call: "fewestBoats([5], 5)", expected: "1", hidden: true },
        { call: "fewestBoats([2, 2, 2], 4)", expected: "2", hidden: true },
        { call: "fewestBoats([4, 1, 4, 1, 4], 5)", expected: "3", hidden: true },
        { call: "fewestBoats([4, 2, 1, 3], 5)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "greedy-1-pairing-bug",
    prompt: {
      id: "prices dan counts sama panjang, berisi angka bulat tidak negatif. Setiap jumlah barang dipasangkan dengan tepat satu harga, dan bestTotal harus mengembalikan total harga × jumlah yang sebesar mungkin. Array kosong menghasilkan 0. Kode ini salah. Cari dan perbaiki.",
      en: "prices and counts have the same length and hold whole numbers that are not negative. Every count is matched with exactly one price, and bestTotal must return the largest possible total of price × count. Empty arrays give 0. This code is wrong. Find and fix the bug.",
    },
    starter: `function bestTotal(prices: number[], counts: number[]): number {
  const p = [...prices].sort((a, b) => a - b);
  const c = [...counts].sort((a, b) => b - a);
  let total = 0;
  for (let i = 0; i < p.length; i++) total += p[i] * c[i];
  return total;
}`,
    solution: `function bestTotal(prices: number[], counts: number[]): number {
  const p = [...prices].sort((a, b) => a - b);
  const c = [...counts].sort((a, b) => a - b);
  let total = 0;
  for (let i = 0; i < p.length; i++) total += p[i] * c[i];
  return total;
}`,
    explanation: {
      id: "Harga terbesar harus bertemu jumlah terbesar, jadi kedua array diurutkan ke arah yang sama. Kalau dua pasangan bersilangan, menukarnya tidak pernah mengurangi total. Itu exchange argument untuk aturan ini.",
      en: "The largest price must meet the largest count, so both arrays are sorted in the same direction. If two pairs are crossed, swapping them never lowers the total. That is the exchange argument for this rule.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestTotal([5, 2, 3], [1, 4, 2])", expected: "28" },
        { call: "bestTotal([7], [3])", expected: "21" },
        { call: "bestTotal([], [])", expected: "0", hidden: true },
        { call: "bestTotal([4, 4], [0, 9])", expected: "36", hidden: true },
        { call: "bestTotal([10, 1, 1], [1, 10, 1])", expected: "102", hidden: true },
        { call: "bestTotal([2, 10, 9], [3, 12, 1])", expected: "149", hidden: true },
      ],
    },
  },
];

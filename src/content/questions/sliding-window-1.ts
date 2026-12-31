import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "sliding-window-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const slidingWindow1: Question[] = [
  {
    ...base,
    id: "sliding-window-1-slide-sum",
    prompt: fill,
    explanation: {
      id: "Window awal berisi 4, 2, 7 dengan jumlah 13. Setiap geseran menambah elemen baru di kanan dan mengurangi elemen yang keluar di kiri. best hanya berubah kalau sum lebih besar, jadi ia bisa tetap saat sum turun.",
      en: "The first window holds 4, 2, 7 with sum 13. Each slide adds the new element on the right and subtracts the one leaving on the left. best changes only when sum is larger, so it can stay while sum drops.",
    },
    task: {
      type: "trace",
      code: `const nums = [4, 2, 7, 1, 8, 3];
const k = 3;
let sum = 0;
for (let i = 0; i < k; i++) sum += nums[i];
let best = sum;
for (let right = k; right < nums.length; right++) {
  sum += nums[right] - nums[right - k];
  best = Math.max(best, sum);
}`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["sum", "best"] },
        { line: 8, visit: 2, variables: ["sum", "best"] },
        { line: 8, visit: 3, variables: ["sum", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-1-leaving",
    prompt: {
      id: "Sebuah window berukuran k digeser sehingga ujung kanan barunya ada di index right (right >= k). Index elemen mana yang keluar dari window?",
      en: "A window of size k slides so that its new right end is at index right (right >= k). Which index leaves the window?",
    },
    choices: [
      {
        prompt: { id: "Index yang keluar", en: "Leaving index" },
        options: [
          { id: "right - k + 1", en: "right - k + 1" },
          { id: "right - 1", en: "right - 1" },
          { id: "right - k", en: "right - k" },
          { id: "k - 1", en: "k - 1" },
        ],
      },
    ],
    explanation: {
      id: "Window baru berisi index right - k + 1 sampai right, yaitu tepat k elemen. Elemen tepat sebelum awal window itu, yaitu right - k, baru saja keluar. right - k + 1 adalah elemen pertama yang masih di dalam.",
      en: "The new window holds indices right - k + 1 through right, exactly k elements. The one just before that start, right - k, has just left. right - k + 1 is the first element still inside.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "sliding-window-1-vowels",
    prompt: predict,
    explanation: {
      id: "Window berukuran 3 pertama selesai saat i bernilai 2, jadi log pertama terjadi di sana. Setelah itu huruf yang keluar dikurangi sebelum log. Teks 6 huruf punya 6 - 3 + 1 = 4 window.",
      en: "The first window of size 3 is complete when i is 2, so the first log happens there. From then on the leaving letter is subtracted before the log. A text of 6 letters has 6 - 3 + 1 = 4 windows.",
    },
    task: {
      type: "output",
      code: `const text = "banana";
const vowels = "aiueo";
let count = 0;
for (let i = 0; i < text.length; i++) {
  if (vowels.includes(text[i])) count++;
  if (i >= 3 && vowels.includes(text[i - 3])) count--;
  if (i >= 2) console.log(i - 2, count);
}`,
    },
  },
  {
    ...base,
    id: "sliding-window-1-wrong-leaver",
    prompt: predict,
    explanation: {
      id: "Kode ini punya bug: yang dikurangi nums[right - k + 1], padahal seharusnya nums[right - k]. Pada right = 2, sum = 3 + 5 - 1 = 7, lalu pada right = 3 menjadi 7 + 2 - 5 = 4. Jumlah window yang benar adalah 6 dan 7.",
      en: "This code has a bug: it subtracts nums[right - k + 1] but should subtract nums[right - k]. At right = 2, sum = 3 + 5 - 1 = 7, and at right = 3 it becomes 7 + 2 - 5 = 4. The correct window sums are 6 and 7.",
    },
    task: {
      type: "output",
      code: `const nums = [3, 1, 5, 2];
const k = 2;
let sum = nums[0] + nums[1];
console.log(sum);
for (let right = k; right < nums.length; right++) {
  sum += nums[right] - nums[right - k + 1];
  console.log(sum);
}`,
    },
  },
  {
    ...base,
    id: "sliding-window-1-max-sum",
    prompt: {
      id: "Tulis maxSum(nums, k) yang mengembalikan jumlah terbesar dari k elemen yang berurutan. k >= 1. Angka boleh negatif. Kalau k lebih besar dari panjang nums, kembalikan undefined. Solusimu harus O(n). Menghitung ulang setiap window akan melewati batas operasi pada input besar.",
      en: "Write maxSum(nums, k), which returns the largest sum of k consecutive elements. k >= 1. Numbers may be negative. When k is larger than the length of nums, return undefined. Your solution must be O(n). Recomputing every window will exceed the operation limit on large input.",
    },
    starter: `function maxSum(nums: number[], k: number): number | undefined {

}`,
    solution: `function maxSum(nums: number[], k: number): number | undefined {
  if (k > nums.length) return undefined;
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let right = k; right < nums.length; right++) {
    sum += nums[right] - nums[right - k];
    if (sum > best) best = sum;
  }
  return best;
}`,
    explanation: {
      id: "Hitung window pertama sekali, lalu perbarui dengan satu penambahan dan satu pengurangan. Mulai best dari window pertama, bukan 0, supaya array yang semuanya negatif tetap benar.",
      en: "Compute the first window once, then update it with one addition and one subtraction. Start best from the first window, not 0, so an all-negative array is still right.",
    },
    task: {
      type: "code",
      tests: [
        { call: "maxSum([2, 1, 5, 1, 3], 2)", expected: "6" },
        { call: "maxSum([4, 4, 4], 3)", expected: "12" },
        { call: "[maxSum([-5, -2, -9], 2), maxSum([7], 1)]", expected: "[-7, 7]", hidden: true },
        { call: "[maxSum([], 1), maxSum([1, 2], 3)]", expected: "[undefined, undefined]", hidden: true },
        { call: "maxSum(Array.from({ length: 8000 }, () => 1), 4000)", expected: "4000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-1-count-windows",
    prompt: {
      id: "Tulis countAbove(nums, k, limit) yang mengembalikan banyaknya window berukuran k (k >= 1) dengan jumlah lebih besar dari limit. Jumlah yang sama dengan limit tidak dihitung. Kalau tidak ada window berukuran k, hasilnya 0.",
      en: "Write countAbove(nums, k, limit), which returns how many windows of size k (k >= 1) have a sum greater than limit. A sum equal to limit does not count. When there is no window of size k, the result is 0.",
    },
    starter: `function countAbove(nums: number[], k: number, limit: number): number {
  return 0;
}`,
    solution: `function countAbove(nums: number[], k: number, limit: number): number {
  let sum = 0;
  let count = 0;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    if (right >= k) sum -= nums[right - k];
    if (right >= k - 1 && sum > limit) count++;
  }
  return count;
}`,
    explanation: {
      id: "Satu loop cukup: tambah elemen kanan, buang elemen kiri setelah window penuh, lalu periksa hanya window yang sudah berukuran k. Memeriksa window yang belum penuh menghasilkan hitungan yang terlalu besar.",
      en: "One loop is enough: add the right element, drop the left one once the window is full, then check only windows of size k. Checking windows that are not full yet gives a count that is too high.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countAbove([1, 4, 2, 6], 2, 5)", expected: "2" },
        { call: "countAbove([5, 5, 5], 1, 4)", expected: "3" },
        { call: "[countAbove([], 2, 0), countAbove([9], 2, 0)]", expected: "[0, 0]", hidden: true },
        { call: "countAbove([9, 0, 0], 2, 5)", expected: "1", hidden: true },
        { call: "countAbove([-3, -1, -2], 2, -4)", expected: "1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-1-from-zero",
    prompt: {
      id: `Tulis semua output program, satu baris per console.log().`,
      en: `Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [4, 2, 1, 6],
      (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c, d]) => {
        const best = -Math.min(a + b, b + c, c + d);
        return {
          explanation: {
            id: `Jumlah ketiga window adalah -${a + b}, -${b + c}, dan -${c + d}, semuanya negatif. fromZero mulai dari 0, yang lebih besar dari semuanya, jadi tetap 0 padahal tidak ada window berjumlah 0. fromFirst mulai dari window pertama dan memberi jawaban yang benar, ${best}.`,
            en: `The three window sums are -${a + b}, -${b + c} and -${c + d}, all negative. fromZero starts at 0, which beats all of them, so it stays 0 although no window adds up to 0. fromFirst starts from the first window and gives the right answer, ${best}.`,
          },
          task: {
            type: "output",
            code: `const nums = [-${a}, -${b}, -${c}, -${d}];
let sum = nums[0] + nums[1];
let fromZero = 0;
let fromFirst = sum;
for (let right = 2; right < nums.length; right++) {
  sum += nums[right] - nums[right - 2];
  fromZero = Math.max(fromZero, sum);
  fromFirst = Math.max(fromFirst, sum);
}
console.log(fromZero, fromFirst);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-1-average",
    prompt: {
      id: `Rata-rata window terbesar berasal dari window dengan jumlah terbesar, jadi cukup membagi sekali di akhir. Tulis semua output program, satu baris per console.log().`,
      en: `The largest window average comes from the window with the largest sum, so one division at the end is enough. Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [2, 1, 4, 3, 7, 9],
      (int) => {
        const [c, d, e] = [int(1, 5), int(1, 5), int(6, 9)];
        // f is picked so that the best sum is never a multiple of 4.
        const f = 6 + ((((int(1, 3) - (c + d + e + 6)) % 4) + 4) % 4);
        return [int(1, 3), int(1, 3), c, d, e, f];
      },
      ([a, b, c, d, e, f]) => {
        const best = c + d + e + f;
        return {
          explanation: {
            id: `Window berukuran 4 punya jumlah ${a + b + c + d}, ${b + c + d + e}, lalu ${best}. Jadi best = ${best}. Math.floor(best / 4) membuang bagian desimal: ${Math.floor(best / 4)}, sedangkan best / 4 menyimpannya: ${best / 4}.`,
            en: `The windows of size 4 add up to ${a + b + c + d}, ${b + c + d + e} and then ${best}. So best = ${best}. Math.floor(best / 4) drops the decimal part: ${Math.floor(best / 4)}, while best / 4 keeps it: ${best / 4}.`,
          },
          task: {
            type: "output",
            code: `const nums = [${a}, ${b}, ${c}, ${d}, ${e}, ${f}];
let sum = nums[0] + nums[1] + nums[2] + nums[3];
let best = sum;
for (let right = 4; right < nums.length; right++) {
  sum += nums[right] - nums[right - 4];
  best = Math.max(best, sum);
}
console.log(Math.floor(best / 4));
console.log(best / 4);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-1-circular",
    prompt: {
      id: `Di sini array dianggap melingkar: setelah elemen terakhir, window lanjut ke elemen pertama lewat right % 4. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
      en: `Here the array is treated as a circle: after the last element the window goes on to the first one through right % 4. Fill in the variables right after the given line has run.`,
    },
    ...varying(
      [6, 2, 4, 8],
      (int) => [int(6, 7), int(1, 3), int(4, 5), int(8, 9)],
      ([a, b, c, d]) => {
        return {
          explanation: {
            id: `Saat right = 3, 4, 5, yang masuk adalah index 3, 0, 1 dan yang keluar index 0, 1, 2. Jumlahnya ${b + c + d}, ${c + d + a}, lalu ${d + a + b}. Yang terbesar, ${c + d + a}, berasal dari window yang menyambung dari akhir ke awal. Window biasa tidak pernah memeriksanya.`,
            en: `When right = 3, 4, 5, indexes 3, 0, 1 come in and indexes 0, 1, 2 go out. The sums are ${b + c + d}, ${c + d + a} and then ${d + a + b}. The largest, ${c + d + a}, comes from a window that wraps from the end to the start. A normal window never checks it.`,
          },
          task: {
            type: "trace",
            code: `const nums = [${a}, ${b}, ${c}, ${d}];
let sum = nums[0] + nums[1] + nums[2];
let best = sum;
for (let right = 3; right < 6; right++) {
  sum += nums[right % 4] - nums[right - 3];
  best = Math.max(best, sum);
}
console.log(best);`,
            checkpoints: [
                { line: 6, visit: 1, variables: ["right", "sum", "best"] },
                { line: 6, visit: 2, variables: ["right", "sum", "best"] },
                { line: 6, visit: 3, variables: ["right", "sum", "best"] },
              ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-1-product",
    prompt: {
      id: `Window ini menyimpan hasil kali, bukan jumlah. Tidak ada angka 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
      en: `This window keeps a product instead of a sum. There is no 0 in the numbers. Fill in the variables right after the given line has run.`,
    },
    ...varying(
      [2, 3, 6, 5, 2],
      (int) => [int(2, 5), int(2, 5), int(6, 7), int(2, 5), int(2, 5)],
      ([a, b, c, d, e]) => {
        return {
          explanation: {
            id: `Elemen yang masuk dikalikan, elemen yang keluar dibagi. Hasil kali window berturut-turut adalah ${a * b}, ${b * c}, ${c * d}, dan ${d * e}. best menyimpan yang terbesar. Mengurangi elemen yang keluar akan salah, karena ia masuk dengan perkalian, jadi harus dibatalkan dengan pembagian.`,
            en: `The entering element is multiplied in and the leaving one is divided out. The products of the windows are ${a * b}, ${b * c}, ${c * d} and ${d * e}. best keeps the largest. Subtracting the leaving element would be wrong, because it came in by multiplication, so it must be undone by division.`,
          },
          task: {
            type: "trace",
            code: `const nums = [${a}, ${b}, ${c}, ${d}, ${e}];
let product = nums[0] * nums[1];
let best = product;
for (let right = 2; right < nums.length; right++) {
  product = (product * nums[right]) / nums[right - 2];
  best = Math.max(best, product);
}
console.log(best);`,
            checkpoints: [
                { line: 6, visit: 1, variables: ["product", "best"] },
                { line: 6, visit: 2, variables: ["product", "best"] },
                { line: 6, visit: 3, variables: ["product", "best"] },
              ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-1-how-many",
    prompt: {
      id: `Sebuah array punya 9 elemen. Berapa banyak window yang ada untuk tiap ukuran?`,
      en: `An array has 9 elements. How many windows are there for each size?`,
    },
    choices: [
      {
        prompt: { id: `Ukuran window 4`, en: `Window size 4` },
        options: [
          { id: `5`, en: `5` },
          { id: `6`, en: `6` },
          { id: `2`, en: `2` },
        ],
      },
      {
        prompt: { id: `Ukuran window 9`, en: `Window size 9` },
        options: [
          { id: `1`, en: `1` },
          { id: `0`, en: `0` },
          { id: `9`, en: `9` },
        ],
      },
      {
        prompt: { id: `Ukuran window 10`, en: `Window size 10` },
        options: [
          { id: `1`, en: `1` },
          { id: `-1`, en: `-1` },
          { id: `0`, en: `0` },
        ],
      },
    ],
    explanation: {
      id: `Window pertama mulai di index 0 dan yang terakhir di index 9 - k, jadi ada 9 - k + 1 window: 6 untuk ukuran 4 dan 1 untuk ukuran 9. Untuk ukuran 10 tidak ada window sama sekali. Kesalahan umum adalah lupa menambah 1.`,
      en: `The first window starts at index 0 and the last one at index 9 - k, so there are 9 - k + 1 windows: 6 for size 4 and 1 for size 9. For size 10 there is no window at all. A common mistake is to forget the 1.`,
    },
    task: { type: "choice", answers: [1, 0, 2] },
  },
  {
    ...base,
    id: "sliding-window-1-update-rule",
    prompt: {
      id: `Window berukuran k digeser satu langkah, sehingga nums[right] masuk.`,
      en: `A window of size k slides one step, so nums[right] comes in.`,
    },
    choices: [
      {
        prompt: { id: `Jumlah window menjadi lebih besar tepat saat`, en: `The window sum gets larger exactly when` },
        options: [
          { id: `nums[right] > 0`, en: `nums[right] > 0` },
          { id: `nums[right] > nums[right - k]`, en: `nums[right] > nums[right - k]` },
          { id: `nums[right] > nums[right - 1]`, en: `nums[right] > nums[right - 1]` },
        ],
      },
      {
        prompt: { id: `Nilai yang tidak selalu bisa diperbarui hanya dari elemen masuk, elemen keluar, dan nilai lama`, en: `The value that cannot always be updated from just the entering element, the leaving element and the old value` },
        options: [
          { id: `Jumlah elemen`, en: `The sum of the elements` },
          { id: `Banyak angka genap`, en: `The number of even numbers` },
          { id: `Elemen terbesar`, en: `The largest element` },
        ],
      },
    ],
    explanation: {
      id: `Jumlah berubah sebesar elemen masuk dikurangi elemen keluar, jadi naik hanya kalau yang masuk lebih besar dari yang keluar. Banyak angka genap juga mudah diperbarui. Elemen terbesar tidak: kalau yang keluar adalah yang terbesar, nilai lama tidak memberi tahu siapa yang terbesar berikutnya.`,
      en: `The sum changes by the entering element minus the leaving one, so it rises only when the one coming in is larger than the one going out. A count of even numbers is also easy to update. The largest element is not: when the leaving one was the largest, the old value does not say which is largest next.`,
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "sliding-window-1-recompute-cost",
    prompt: {
      id: `Program ini menjumlahkan ulang setiap window dari awal, dengan ukuran window setengah dari n. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n di bawah, apa rumusnya, dan bagaimana pertumbuhannya?`,
      en: `This program adds up every window from scratch, with a window size of half of n. Count only the console.log() calls when work(n) is called once. How many are there for the n below, what is the formula, and how does it grow?`,
    },
    ...varying(
      [10],
      (int) => [int(7, 32)],
      ([n]) => {
        const k = Math.floor(n / 2);
        return {
          explanation: {
            id: `Untuk n = ${n}, k = ${k}. Ada n - k + 1 = ${n - k + 1} window dan tiap window dibaca k kali, jadi totalnya ${(n - k + 1) * k}. Keduanya tumbuh sekitar n / 2, sehingga hasil kalinya quadratic. Window yang digeser hanya butuh O(n).`,
            en: `For n = ${n}, k = ${k}. There are n - k + 1 = ${n - k + 1} windows and each is read k times, so the total is ${(n - k + 1) * k}. Both grow about like n / 2, so their product is quadratic. A sliding window needs only O(n).`,
          },
          task: {
            type: "complexity",
            code: `function work(n: number): void {
  const k = Math.floor(n / 2);
  for (let start = 0; start + k <= n; start++) {
    let sum = 0;
    for (let i = start; i < start + k; i++) {
      console.log(i);
      sum += i;
    }
  }
}`,
            call: "work(n)",
            n,
            formula: "(n-floor(n/2)+1)*floor(n/2)",
            growth: "quadratic",
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-1-lowest-start",
    prompt: {
      id: `Tulis lowestStart(nums, k) yang mengembalikan index awal window berukuran k (k >= 1) dengan jumlah terkecil. Kalau ada beberapa yang sama kecil, pilih yang paling kiri. Kalau k lebih besar dari panjang nums, kembalikan -1. Angka boleh negatif. Waktunya harus O(n): ada test dengan 10000 angka.`,
      en: `Write lowestStart(nums, k), which returns the start index of the window of size k (k >= 1) with the smallest sum. When several are equally small, take the leftmost one. When k is larger than the length of nums, return -1. Numbers may be negative. It must run in O(n): one test has 10000 numbers.`,
    },
    starter: `function lowestStart(nums: number[], k: number): number {
  return 0;
}`,
    solution: `function lowestStart(nums: number[], k: number): number {
  if (k > nums.length) return -1;
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  let start = 0;
  for (let right = k; right < nums.length; right++) {
    sum += nums[right] - nums[right - k];
    if (sum < best) {
      best = sum;
      start = right - k + 1;
    }
  }
  return start;
}`,
    explanation: {
      id: `Simpan dua hal: jumlah terkecil dan index awalnya, right - k + 1. Pakai <, bukan <=, supaya window paling kiri menang saat sama. Jumlah terkecil mulai dari window pertama, bukan 0.`,
      en: `Keep two things: the smallest sum and its start index, right - k + 1. Use <, not <=, so the leftmost window wins a tie. The smallest sum starts from the first window, not from 0.`,
    },
    task: {
      type: "code",
      tests: [
        { call: "lowestStart([5, 2, 1, 6, 3], 2)", expected: "1" },
        { call: "lowestStart([4, 9, 8, 1, 1, 1], 3)", expected: "3" },
        { call: "lowestStart([3, 1, 3, 1], 2)", expected: "0", hidden: true },
        { call: "lowestStart([-1, -2, -8, 4], 2)", expected: "1", hidden: true },
        { call: "lowestStart([7], 1)", expected: "0", hidden: true },
        { call: "lowestStart([1, 2], 3)", expected: "-1", hidden: true },
        { call: "lowestStart([], 1)", expected: "-1", hidden: true },
        { call: "lowestStart(Array.from({ length: 10000 }, () => 1), 5000)", expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-1-window-sums",
    prompt: {
      id: `windowSums(nums, k) harus mengembalikan array berisi jumlah setiap window berukuran k (k >= 1), dari kiri ke kanan. Kalau k lebih besar dari panjang nums, hasilnya kosong. Ada satu hasil yang hilang. Perbaiki.`,
      en: `windowSums(nums, k) must return an array with the sum of every window of size k (k >= 1), from left to right. When k is larger than the length of nums, the result is empty. One result is missing. Fix it.`,
    },
    starter: `function windowSums(nums: number[], k: number): number[] {
  if (k > nums.length) return [];
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  const result: number[] = [];
  for (let right = k; right < nums.length; right++) {
    sum += nums[right] - nums[right - k];
    result.push(sum);
  }
  return result;
}`,
    solution: `function windowSums(nums: number[], k: number): number[] {
  if (k > nums.length) return [];
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  const result: number[] = [sum];
  for (let right = k; right < nums.length; right++) {
    sum += nums[right] - nums[right - k];
    result.push(sum);
  }
  return result;
}`,
    explanation: {
      id: `Loop geser hanya menghasilkan window kedua dan seterusnya. Window pertama dihitung oleh loop sebelumnya, jadi jumlahnya harus disimpan sekali sebelum geser. Hasil yang benar punya n - k + 1 elemen, sedangkan kode yang salah hanya n - k.`,
      en: `The sliding loop only produces the second window onward. The first window is added up by the loop before it, so its sum must be saved once before sliding. The right result has n - k + 1 elements, while the broken code has only n - k.`,
    },
    task: {
      type: "code",
      tests: [
        { call: "windowSums([2, 4, 1, 5], 2)", expected: "[6, 5, 6]" },
        { call: "windowSums([3, 3, 3], 3)", expected: "[9]" },
        { call: "windowSums([7, -2], 1)", expected: "[7, -2]", hidden: true },
        { call: "windowSums([1, 2], 3)", expected: "[]", hidden: true },
        { call: "windowSums([], 1)", expected: "[]", hidden: true },
        { call: "windowSums([1, 2, 3, 4, 5], 4)", expected: "[10, 14]", hidden: true },
      ],
    },
  },
];

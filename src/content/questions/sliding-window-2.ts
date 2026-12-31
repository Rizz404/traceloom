import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "sliding-window-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const slidingWindow2: Question[] = [
  {
    ...base,
    id: "sliding-window-2-under-limit",
    prompt: fill,
    explanation: {
      id: "right memperbesar window. Kalau sum melewati 8, while membuang elemen dari kiri sampai jumlahnya sah lagi. Panjang window adalah right - left + 1, dan best menyimpan yang terpanjang.",
      en: "right grows the window. When sum goes above 8, the while loop drops elements from the left until the sum is valid again. The window length is right - left + 1, and best keeps the longest one.",
    },
    task: {
      type: "trace",
      code: `const nums = [3, 1, 2, 5, 1];
let left = 0;
let sum = 0;
let best = 0;
for (let right = 0; right < nums.length; right++) {
  sum += nums[right];
  while (sum > 8) {
    sum -= nums[left];
    left++;
  }
  best = Math.max(best, right - left + 1);
}`,
      checkpoints: [
        { line: 11, visit: 3, variables: ["left", "sum", "best"] },
        { line: 11, visit: 4, variables: ["left", "sum", "best"] },
        { line: 11, visit: 5, variables: ["left", "sum", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-2-why-linear",
    prompt: {
      id: "Sebuah variable window memakai for untuk right dan while di dalamnya untuk menaikkan left. left tidak pernah turun dan tidak melewati right + 1. Kenapa total waktunya O(n)?",
      en: "A variable window uses a for loop for right and an inner while that raises left. left never decreases and never passes right + 1. Why is the total time O(n)?",
    },
    choices: [
      {
        prompt: { id: "Alasan", en: "Reason" },
        options: [
          { id: "left naik paling banyak n kali sepanjang seluruh program", en: "left is raised at most n times over the whole run" },
          { id: "while selalu berjalan tepat sekali per right", en: "the while loop always runs exactly once per right" },
          { id: "Loop bersarang selalu O(n)", en: "Nested loops are always O(n)" },
          { id: "while berjalan paling banyak sekali sepanjang program", en: "the while loop runs at most once over the whole run" },
        ],
      },
    ],
    explanation: {
      id: "Satu putaran for bisa menjalankan while berkali-kali, tetapi semua putaran while berbagi batas yang sama: left hanya bisa naik n kali. Jadi totalnya paling banyak n langkah right dan n langkah left.",
      en: "One turn of the for loop may run the while many times, but all while turns share one budget: left can only rise n times. So there are at most n steps of right and n steps of left.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "sliding-window-2-unique",
    prompt: predict,
    explanation: {
      id: 'Saat huruf yang masuk sudah ada di window, huruf di kiri dibuang sampai duplikatnya keluar. Pada "b" kedua, "a" dan "b" pertama dibuang. Log mencetak isi window setelah huruf baru masuk.',
      en: 'When the incoming letter is already in the window, letters on the left are dropped until the duplicate is gone. At the second "b", the first "a" and "b" are dropped. The log prints the window after the new letter enters.',
    },
    task: {
      type: "output",
      code: `const text = "abcbda";
const seen = new Set<string>();
let left = 0;
for (let right = 0; right < text.length; right++) {
  while (seen.has(text[right])) {
    seen.delete(text[left]);
    left++;
  }
  seen.add(text[right]);
  console.log(text.slice(left, right + 1));
}`,
    },
  },
  {
    ...base,
    id: "sliding-window-2-shortest-trace",
    prompt: fill,
    explanation: {
      id: "Di sini while berjalan selama window masih memenuhi sum >= 7. Panjangnya dicatat dulu, lalu elemen kiri dibuang untuk mencari window yang lebih pendek. Setelah while selesai, sum sudah di bawah 7.",
      en: "Here the while loop runs as long as the window still satisfies sum >= 7. The length is recorded first, then the left element is dropped to look for a shorter window. After the while ends, sum is below 7.",
    },
    task: {
      type: "trace",
      code: `const nums = [2, 3, 1, 4, 5];
let left = 0;
let sum = 0;
let best = 99;
for (let right = 0; right < nums.length; right++) {
  sum += nums[right];
  while (sum >= 7) {
    best = Math.min(best, right - left + 1);
    sum -= nums[left];
    left++;
  }
}`,
      checkpoints: [
        { line: 10, visit: 1, variables: ["left", "sum", "best"] },
        { line: 10, visit: 2, variables: ["left", "sum", "best"] },
        { line: 10, visit: 4, variables: ["left", "sum", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-2-shortest",
    prompt: {
      id: "Semua angka di nums adalah positif dan target > 0. Tulis shortestLength(nums, target) yang mengembalikan panjang subarray berurutan terpendek dengan jumlah >= target. Kalau tidak ada, kembalikan 0. Solusimu harus O(n). Mencoba setiap titik awal akan melewati batas operasi pada input besar.",
      en: "All numbers in nums are positive and target > 0. Write shortestLength(nums, target), which returns the length of the shortest consecutive subarray with a sum >= target. Return 0 when there is none. Your solution must be O(n). Trying every start point will exceed the operation limit on large input.",
    },
    starter: `function shortestLength(nums: number[], target: number): number {
  return nums.length;
}`,
    solution: `function shortestLength(nums: number[], target: number): number {
  let left = 0;
  let sum = 0;
  let best = 0;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      const length = right - left + 1;
      if (best === 0 || length < best) best = length;
      sum -= nums[left];
      left++;
    }
  }
  return best;
}`,
    explanation: {
      id: "Karena semua angka positif, memperkecil window selalu menurunkan sum. Jadi begitu window memenuhi target, catat panjangnya dan geser left selama masih memenuhi. Nilai 0 dipakai sebagai tanda belum ada jawaban.",
      en: "Because all numbers are positive, shrinking the window always lowers the sum. So once a window meets the target, record its length and move left while it still does. The value 0 marks that there is no answer yet.",
    },
    task: {
      type: "code",
      tests: [
        { call: "shortestLength([2, 3, 1, 2, 4, 3], 7)", expected: "2" },
        { call: "shortestLength([1, 1, 1], 9)", expected: "0" },
        { call: "[shortestLength([], 3), shortestLength([5], 5), shortestLength([2, 2, 2], 4)]", expected: "[0, 1, 2]", hidden: true },
        { call: "shortestLength([1, 2, 3], 6)", expected: "3", hidden: true },
        { call: "shortestLength(Array.from({ length: 8000 }, () => 1), 4000)", expected: "4000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-2-two-kinds",
    prompt: {
      id: "Tulis longestTwoKinds(items) yang mengembalikan panjang subarray berurutan terpanjang yang berisi paling banyak dua nilai berbeda. Untuk array kosong, hasilnya 0.",
      en: "Write longestTwoKinds(items), which returns the length of the longest consecutive subarray holding at most two different values. For an empty array the result is 0.",
    },
    starter: `function longestTwoKinds(items: number[]): number {
  return items.length;
}`,
    solution: `function longestTwoKinds(items: number[]): number {
  const counts = new Map<number, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < items.length; right++) {
    counts.set(items[right], (counts.get(items[right]) ?? 0) + 1);
    while (counts.size > 2) {
      const out = items[left];
      counts.set(out, counts.get(out)! - 1);
      if (counts.get(out) === 0) counts.delete(out);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
    explanation: {
      id: "Map menyimpan berapa kali tiap nilai ada di window. Saat jenisnya menjadi tiga, buang dari kiri dan hapus key yang jumlahnya turun ke 0. Kalau key tidak dihapus, size tidak pernah berkurang.",
      en: "A Map stores how often each value is in the window. When there are three kinds, drop from the left and delete a key whose count falls to 0. Without that delete, size never goes down.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestTwoKinds([1, 2, 1, 3, 3])", expected: "3" },
        { call: "longestTwoKinds([4, 4, 4])", expected: "3" },
        { call: "[longestTwoKinds([]), longestTwoKinds([7])]", expected: "[0, 1]", hidden: true },
        { call: "longestTwoKinds([1, 2, 3, 2, 2, 3])", expected: "5", hidden: true },
        { call: "longestTwoKinds([-1, 0, -1, 0, 5])", expected: "4", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-2-rising-run",
    prompt: {
      id: `Window ini harus selalu naik: tiap elemen lebih besar dari sebelumnya. Tulis semua output program, satu baris per console.log().`,
      en: `This window must always rise: every element is larger than the one before. Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [3, 1, 5, 2],
      (int) => [int(2, 4), int(1, 3), int(5, 9), int(1, 4)],
      ([m, pick, s, t]) => {
        const second = m + pick;
        const nums = [...Array.from({ length: m }, (_, i) => s + 2 * i), ...Array.from({ length: second }, (_, i) => t + 3 * i)];
        return {
          explanation: {
            id: `Saat elemen tidak naik, tidak ada window yang boleh berisi elemen itu bersama elemen sebelumnya. Karena itu left langsung lompat ke right, tanpa while. Ini terjadi sekali, di index ${m}. Bagian naik pertama panjangnya ${m} dan yang kedua ${second}, jadi best = ${second}.`,
            en: `When an element does not rise, no window may hold it together with the element before it. So left jumps straight to right, with no while. This happens once, at index ${m}. The first rising part has length ${m} and the second ${second}, so best = ${second}.`,
          },
          task: {
            type: "output",
            code: `const nums = [${nums.join(", ")}];
let left = 0;
let best = 1;
for (let right = 1; right < nums.length; right++) {
  if (nums[right] <= nums[right - 1]) left = right;
  best = Math.max(best, right - left + 1);
}
console.log(left, best);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-2-count-subarrays",
    prompt: {
      id: `Semua angka positif. Untuk tiap right, ada right - left + 1 subarray sah yang berakhir di right. Tulis semua output program, satu baris per console.log().`,
      en: `All numbers are positive. For every right there are right - left + 1 valid subarrays that end at right. Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [2, 1, 2, 4, 6],
      (int) => [int(2, 3), int(1, 2), int(1, 2), int(3, 5), int(5, 6)],
      ([a, b, c, d, limit]) => {
        const xs = [a, b, c, d];
        const added: number[] = [];
        let from = 0;
        for (let to = 0; to < 4; to++) {
          while (xs.slice(from, to + 1).reduce((x, y) => x + y, 0) > limit) from++;
          added.push(to - from + 1);
        }
        return {
          explanation: {
            id: `Setelah while, window adalah yang terpanjang dengan jumlah paling banyak ${limit} yang berakhir di right. Semua akhiran window itu juga sah. Yang ditambahkan berturut-turut adalah ${added.join(", ")}, totalnya ${added.reduce((x, y) => x + y, 0)}. Ini menghitung banyaknya subarray, bukan panjang terpanjang.`,
            en: `After the while, the window is the longest one with a sum of at most ${limit} that ends at right. Every ending part of that window is valid too. The amounts added are ${added.join(", ")}, ${added.reduce((x, y) => x + y, 0)} in total. This counts subarrays, not the longest length.`,
          },
          task: {
            type: "output",
            code: `const nums = [${a}, ${b}, ${c}, ${d}];
let left = 0;
let sum = 0;
let count = 0;
for (let right = 0; right < nums.length; right++) {
  sum += nums[right];
  while (sum > ${limit}) {
    sum -= nums[left];
    left++;
  }
  count += right - left + 1;
}
console.log(count);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-2-record-early",
    prompt: {
      id: `Program ini ingin mencari window terpanjang yang jumlahnya tidak melewati angka di kondisi loop dalam, tetapi satu baris ada di tempat yang salah. Tulis semua output program, satu baris per console.log().`,
      en: `This program wants the longest window whose sum does not exceed the number in the inner loop condition, but one line is in the wrong place. Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [1, 2, 1, 7, 2],
      (int) => [int(1, 2), int(1, 2), int(1, 2), int(6, 9), int(1, 2)],
      ([a, b, c, big, d]) => {
        return {
          explanation: {
            id: `best dicatat sebelum while membuang elemen. Saat ${big} masuk, window ${a}, ${b}, ${c}, ${big} berjumlah ${a + b + c + big}, lebih dari ${big}, tetapi panjangnya 4 sudah tercatat. Jawaban yang benar adalah 3. Untuk yang terpanjang, catat setelah window sah lagi.`,
            en: `best is recorded before the while drops anything. When ${big} comes in, the window ${a}, ${b}, ${c}, ${big} adds up to ${a + b + c + big}, above ${big}, yet its length 4 is already recorded. The right answer is 3. For the longest, record after the window is valid again.`,
          },
          task: {
            type: "output",
            code: `const nums = [${a}, ${b}, ${c}, ${big}, ${d}];
let left = 0;
let sum = 0;
let best = 0;
for (let right = 0; right < nums.length; right++) {
  sum += nums[right];
  best = Math.max(best, right - left + 1);
  while (sum > ${big}) {
    sum -= nums[left];
    left++;
  }
}
console.log(best);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-2-close-values",
    prompt: {
      id: `Array ini urut naik. Window sah kalau nilai terbesar dikurangi nilai terkecil tidak melewati batas. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
      en: `This array is in ascending order. A window is valid when its largest value minus its smallest one does not exceed the limit. Fill in the variables right after the given line has run.`,
    },
    ...varying(
      [4, 2, 3, 4, 2, 5],
      (int) => [int(1, 20), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(5, 6)],
      ([start, g1, g2, g3, g4, limit]) => {
        const nums = [start];
        for (const g of [g1, g2, g3, g4]) nums.push(nums[nums.length - 1] + g);
        const lefts: number[] = [];
        let from = 0;
        for (const value of nums) {
          while (value - nums[from] > limit) from++;
          lefts.push(from);
        }
        return {
          explanation: {
            id: `Karena urut, nilai terkecil window adalah nums[left] dan yang terbesar nums[right], jadi tidak perlu mencarinya. Selama selisihnya lebih dari ${limit}, left maju. Nilai left di tiap putaran for adalah ${lefts.join(", ")}. left tidak pernah mundur, sehingga totalnya O(n).`,
            en: `Because it is sorted, the smallest value of the window is nums[left] and the largest is nums[right], so there is nothing to search for. While their difference is above ${limit}, left moves. The values of left over the turns of the for loop are ${lefts.join(", ")}. left never goes back, so the total is O(n).`,
          },
          task: {
            type: "trace",
            code: `const nums = [${nums.join(", ")}];
let left = 0;
let best = 0;
for (let right = 0; right < nums.length; right++) {
  while (nums[right] - nums[left] > ${limit}) left++;
  const gap = nums[right] - nums[left];
  best = Math.max(best, right - left + 1);
}
console.log(best);`,
            checkpoints: [
                { line: 7, visit: 3, variables: ["left", "gap", "best"] },
                { line: 7, visit: 4, variables: ["left", "gap", "best"] },
                { line: 7, visit: 5, variables: ["left", "gap", "best"] },
              ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-2-two-copies",
    prompt: {
      id: `Program ini mencari window terpendek yang berisi dua angka yang sama dengan nilai pada if. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
      en: `This program looks for the shortest window holding two numbers equal to the value in the if. Fill in the variables right after the given line has run.`,
    },
    ...varying(
      [1, 3, 2, 7, 3],
      (int) => [int(1, 3), int(3, 4), int(1, 2), int(7, 9), int(1, 5)],
      ([lead, first, second, t, other]) => {
        const a = lead;
        const b = a + first;
        const c = b + second;
        const nums = Array.from({ length: c + 1 }, (_, i) => (i === a || i === b || i === c ? t : other));
        return {
          explanation: {
            id: `Nilai ${t} ada di index ${a}, ${b}, dan ${c}. Saat ${t} kedua masuk, while mencatat panjang window lalu membuang dari kiri sampai ${t} pertama keluar, dan best menjadi ${first + 1}. Saat ${t} ketiga masuk, hal yang sama terjadi lagi dan best turun menjadi ${second + 1}. Panjang dicatat di dalam while, sebelum elemen kiri dibuang.`,
            en: `The value ${t} is at indexes ${a}, ${b} and ${c}. When the second ${t} comes in, the while records the window length and drops from the left until the first ${t} leaves, and best becomes ${first + 1}. When the third ${t} comes in, the same happens again and best falls to ${second + 1}. The length is recorded inside the while, before the left element is dropped.`,
          },
          task: {
            type: "trace",
            code: `const nums = [${nums.join(", ")}];
let left = 0;
let count = 0;
let best = 99;
for (let right = 0; right < nums.length; right++) {
  if (nums[right] === ${t}) count++;
  while (count >= 2) {
    best = Math.min(best, right - left + 1);
    if (nums[left] === ${t}) count--;
    left++;
  }
}
console.log(best);`,
            checkpoints: [1, a + 1, b + 1].map((visit) => ({ line: 10, visit, variables: ["left", "count", "best"] })),
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "sliding-window-2-negative",
    prompt: {
      id: `Program ini mencari window terpanjang dengan jumlah paling banyak 5, tetapi ada angka negatif.`,
      en: `This program looks for the longest window with a sum of at most 5, but there is a negative number.`,
    },
    code: `const nums = [4, 3, -5];
let left = 0;
let sum = 0;
let best = 0;
for (let right = 0; right < nums.length; right++) {
  sum += nums[right];
  while (sum > 5) sum -= nums[left++];
  best = Math.max(best, right - left + 1);
}
console.log(best);`,
    choices: [
      {
        prompt: { id: `Output program`, en: `Program output` },
        options: [
          { id: `1`, en: `1` },
          { id: `2`, en: `2` },
          { id: `3`, en: `3` },
        ],
      },
      {
        prompt: { id: `Panjang subarray terpanjang yang sebenarnya sah`, en: `Length of the longest subarray that is really valid` },
        options: [
          { id: `1`, en: `1` },
          { id: `2`, en: `2` },
          { id: `3`, en: `3` },
        ],
      },
    ],
    explanation: {
      id: `4 dibuang saat jumlahnya 7. Setelah itu -5 masuk dan window 3, -5 panjangnya 2. Padahal seluruhnya berjumlah 2, jadi jawaban benarnya 3. Dengan angka negatif, elemen yang sudah dibuang bisa saja sah lagi nanti.`,
      en: `4 is dropped when the sum is 7. Then -5 comes in and the window 3, -5 has length 2. Yet all three add up to 2, so the right answer is 3. With negative numbers, a dropped element may become valid again later.`,
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "sliding-window-2-shortest-rule",
    prompt: {
      id: `Kamu mencari subarray terpendek yang berisi minimal 3 angka 0. zeros menghitung angka 0 di window, dan right menambah elemen satu per satu.`,
      en: `You look for the shortest subarray with at least 3 zeros. zeros counts the zeros in the window, and right adds one element at a time.`,
    },
    choices: [
      {
        prompt: { id: `Kondisi loop dalam yang membuang dari kiri`, en: `Condition of the inner loop that drops from the left` },
        options: [
          { id: `zeros < 3`, en: `zeros < 3` },
          { id: `zeros >= 3`, en: `zeros >= 3` },
          { id: `zeros > 3`, en: `zeros > 3` },
        ],
      },
      {
        prompt: { id: `Tempat mencatat panjang window`, en: `Where to record the window length` },
        options: [
          { id: `Setelah loop dalam selesai`, en: `After the inner loop ends` },
          { id: `Di dalam loop dalam, sebelum membuang`, en: `Inside the inner loop, before dropping` },
          { id: `Sebelum loop dalam, untuk setiap right`, en: `Before the inner loop, for every right` },
        ],
      },
    ],
    explanation: {
      id: `Untuk yang terpendek, window dikecilkan selama masih memenuhi aturan, yaitu zeros >= 3. Panjangnya dicatat di dalam loop itu sebelum elemen kiri dibuang. Setelah loop selesai, window sudah tidak memenuhi lagi, jadi panjangnya tidak boleh dipakai. Memakai > akan melewatkan window dengan tepat 3 angka 0.`,
      en: `For the shortest, the window shrinks while it still meets the rule, zeros >= 3. The length is recorded inside that loop before the left element is dropped. After the loop the window no longer qualifies, so its length must not be used. Using > would miss windows with exactly 3 zeros.`,
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "sliding-window-2-flip-zeros",
    prompt: {
      id: `nums hanya berisi 0 dan 1. Kamu boleh mengubah paling banyak k angka 0 menjadi 1 (k >= 0). Tulis longestOnes(nums, k) yang mengembalikan panjang deret angka 1 berurutan terpanjang yang bisa didapat. Jangan ubah nums. Array kosong menghasilkan 0. Waktunya harus O(n): ada test dengan 10000 angka.`,
      en: `nums holds only 0s and 1s. You may turn at most k zeros into ones (k >= 0). Write longestOnes(nums, k), which returns the length of the longest run of consecutive ones you can get. Do not change nums. An empty array gives 0. It must run in O(n): one test has 10000 numbers.`,
    },
    starter: `function longestOnes(nums: number[], k: number): number {
  return k;
}`,
    solution: `function longestOnes(nums: number[], k: number): number {
  let left = 0;
  let zeros = 0;
  let best = 0;
  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) zeros++;
    while (zeros > k) {
      if (nums[left] === 0) zeros--;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
    explanation: {
      id: `Soal ini sama dengan mencari window terpanjang yang berisi paling banyak k angka 0. Tidak ada yang perlu diubah di data. Cukup hitung angka 0 di window, dan buang dari kiri selama jumlahnya lebih dari k.`,
      en: `This is the same as finding the longest window with at most k zeros. Nothing in the data needs to change. Just count the zeros in the window, and drop from the left while there are more than k.`,
    },
    task: {
      type: "code",
      tests: [
        { call: "longestOnes([1, 0, 1, 1, 0, 1], 1)", expected: "4" },
        { call: "longestOnes([1, 1, 0, 0, 1, 1, 1], 0)", expected: "3" },
        { call: "longestOnes([], 2)", expected: "0", hidden: true },
        { call: "longestOnes([0, 0, 0], 0)", expected: "0", hidden: true },
        { call: "longestOnes([0, 0], 5)", expected: "2", hidden: true },
        { call: "longestOnes([1, 0, 0, 1, 0, 1, 1], 2)", expected: "5", hidden: true },
        { call: "longestOnes(Array.from({ length: 10000 }, () => 1), 0)", expected: "10000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-2-max-copies",
    prompt: {
      id: `longestLimited(items, limit) harus mengembalikan panjang subarray berurutan terpanjang di mana setiap nilai muncul paling banyak limit kali (limit >= 1). Array kosong menghasilkan 0. Kode ini memakai aturan window yang salah. Perbaiki.`,
      en: `longestLimited(items, limit) must return the length of the longest consecutive subarray in which every value appears at most limit times (limit >= 1). An empty array gives 0. This code uses the wrong window rule. Fix it.`,
    },
    starter: `function longestLimited(items: number[], limit: number): number {
  const counts = new Map<number, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < items.length; right++) {
    counts.set(items[right], (counts.get(items[right]) ?? 0) + 1);
    while (counts.size > limit) {
      const out = items[left];
      counts.set(out, counts.get(out)! - 1);
      if (counts.get(out) === 0) counts.delete(out);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
    solution: `function longestLimited(items: number[], limit: number): number {
  const counts = new Map<number, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < items.length; right++) {
    counts.set(items[right], (counts.get(items[right]) ?? 0) + 1);
    while (counts.get(items[right])! > limit) {
      const out = items[left];
      counts.set(out, counts.get(out)! - 1);
      if (counts.get(out) === 0) counts.delete(out);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
    explanation: {
      id: `Ukuran counts adalah banyak nilai yang berbeda, bukan berapa kali satu nilai muncul. Hanya nilai yang baru masuk yang bisa melewati limit, jadi kondisinya cukup memeriksa hitungan items[right], lalu buang dari kiri sampai hitungan itu turun.`,
      en: `The size of counts is the number of different values, not how often one value appears. Only the value that just came in can pass limit, so the condition only needs to check the count of items[right], then drop from the left until that count falls.`,
    },
    task: {
      type: "code",
      tests: [
        { call: "longestLimited([1, 1, 1, 2], 2)", expected: "3" },
        { call: "longestLimited([1, 2, 3, 4], 1)", expected: "4" },
        { call: "longestLimited([], 2)", expected: "0", hidden: true },
        { call: "longestLimited([5], 1)", expected: "1", hidden: true },
        { call: "longestLimited([3, 3, 3], 1)", expected: "1", hidden: true },
        { call: "longestLimited([1, 2, 1, 2, 1, 3], 2)", expected: "5", hidden: true },
      ],
    },
  },
];

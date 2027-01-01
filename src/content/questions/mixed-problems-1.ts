import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "mixed-problems-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const mixedProblems1: Question[] = [
  {
    ...base,
    id: "mixed-problems-1-lonely-letter",
    prompt: predict,
    explanation: {
      id: 'Pola ini adalah menghitung frekuensi dengan hash map. Loop pertama menghitung semua huruf, lalu loop kedua mengikuti urutan teks. "s" dan "w" berjumlah lebih dari 1, jadi huruf pertama yang hanya muncul sekali adalah "i" di index 2.',
      en: 'The pattern is frequency counting with a hash map. The first loop counts every letter, then the second follows the order of the text. "s" and "w" occur more than once, so the first letter that occurs once is "i" at index 2.',
    },
    task: {
      type: "output",
      code: `const text = "swiss wow";
const counts = new Map<string, number>();
for (const ch of text) counts.set(ch, (counts.get(ch) ?? 0) + 1);
for (let i = 0; i < text.length; i++) {
  if (counts.get(text[i]) === 1) {
    console.log(i, text[i]);
    break;
  }
}
console.log(counts.get("s"), counts.get("w"));`,
    },
  },
  {
    ...base,
    id: "mixed-problems-1-mystery",
    prompt: {
      id: "Apa hasil mystery([5, 1, 5, 5, 1, 2])?",
      en: "What does mystery([5, 1, 5, 5, 1, 2]) return?",
    },
    code: `function mystery(a: number[]): number {
  let write = 0;
  const seen = new Set<number>();
  for (let read = 0; read < a.length; read++) {
    if (!seen.has(a[read])) {
      seen.add(a[read]);
      a[write] = a[read];
      write++;
    }
  }
  return write;
}`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "6", en: "6" },
          { id: "1", en: "1" },
        ],
      },
    ],
    explanation: {
      id: "Ini pola dua pointer searah: read membaca semua elemen, write hanya maju untuk nilai yang baru. Set mengingat nilai yang sudah ada. Nilai berbeda adalah 5, 1, dan 2, jadi hasilnya 3.",
      en: "This is the same direction two pointers pattern: read visits every element and write moves only for a new value. The Set remembers values already kept. The distinct values are 5, 1 and 2, so the result is 3.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "mixed-problems-1-shuffled-words",
    prompt: {
      id: "Dua kata sekelompok kalau huruf-hurufnya sama persis dengan jumlah yang sama, hanya urutannya boleh berbeda. Tulis countGroups(words) yang mengembalikan banyaknya kelompok. Semua kata berisi huruf kecil a sampai z dan bisa kosong.",
      en: "Two words are in the same group when they have exactly the same letters the same number of times, in any order. Write countGroups(words), which returns how many groups there are. All words use lowercase a to z and may be empty.",
    },
    starter: `function countGroups(words: string[]): number {
  return words.length;
}`,
    solution: `function countGroups(words: string[]): number {
  const keys = new Set<string>();
  for (const word of words) keys.add(word.split("").sort().join(""));
  return keys.size;
}`,
    explanation: {
      id: "Buat key yang sama untuk kata sekelompok, misalnya huruf yang sudah diurutkan, lalu hitung key yang berbeda dengan Set. Hanya membandingkan huruf yang ada, tanpa jumlahnya, akan salah.",
      en: "Build one key shared by words of a group, for example the sorted letters, then count distinct keys with a Set. Comparing only which letters appear, without their counts, gives a wrong result.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'countGroups(["tea", "ate", "bat"])', expected: "2" },
        { call: 'countGroups(["a", "b", "c"])', expected: "3" },
        { call: 'countGroups(["aab", "abb", "baa"])', expected: "2", hidden: true },
        { call: "countGroups([])", expected: "0", hidden: true },
        { call: 'countGroups(["", "", "z"])', expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-1-best-gap",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Ini satu kali jalan sambil mengingat nilai terkecil sejauh ini. best adalah selisih terbesar antara harga sekarang dan low. Saat low turun menjadi 2, best yang lama tetap disimpan.",
      en: "This is a single pass that remembers the smallest value so far. best is the largest difference between the current price and low. When low drops to 2, the old best is kept.",
    },
    task: {
      type: "trace",
      code: `const prices = [8, 3, 6, 2, 7];
let low = prices[0];
let best = 0;
for (let i = 1; i < prices.length; i++) {
  best = Math.max(best, prices[i] - low);
  low = Math.min(low, prices[i]);
}`,
      checkpoints: [
        { line: 6, visit: 2, variables: ["low", "best"] },
        { line: 6, visit: 3, variables: ["low", "best"] },
        { line: 6, visit: 4, variables: ["low", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-1-longest-chain",
    prompt: {
      id: "Tulis longestChain(nums) yang mengembalikan panjang deret bilangan bulat berurutan terpanjang (misalnya 4, 5, 6) yang semua nilainya ada di nums. Posisi di array tidak penting dan duplikat dihitung sekali. Array kosong menghasilkan 0. Solusimu harus O(n log n) atau lebih cepat. Solusi O(n^2) akan melewati batas operasi pada input besar.",
      en: "Write longestChain(nums), which returns the length of the longest run of consecutive integers (such as 4, 5, 6) whose values all appear in nums. Their positions do not matter and duplicates count once. An empty array gives 0. Your solution must be O(n log n) or faster. An O(n^2) solution will exceed the operation limit on large input.",
    },
    starter: `function longestChain(nums: number[]): number {
  return 0;
}`,
    solution: `function longestChain(nums: number[]): number {
  const values = new Set(nums);
  let best = 0;
  for (const x of values) {
    if (values.has(x - 1)) continue;
    let length = 1;
    while (values.has(x + length)) length++;
    best = Math.max(best, length);
  }
  return best;
}`,
    explanation: {
      id: "Masukkan semua nilai ke Set, lalu mulai menghitung hanya dari nilai yang tidak punya x - 1. Setiap nilai dikunjungi paling banyak dua kali, jadi rata-rata O(n). Mengurutkan lalu memindai juga benar, dengan O(n log n).",
      en: "Put every value in a Set, then start counting only from values without x - 1. Each value is visited at most twice, so it is O(n) on average. Sorting and scanning is also correct, at O(n log n).",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestChain([10, 4, 6, 5])", expected: "3" },
        { call: "longestChain([1, 3, 5])", expected: "1" },
        { call: "[longestChain([]), longestChain([9])]", expected: "[0, 1]", hidden: true },
        { call: "longestChain([2, 2, 3, 3])", expected: "2", hidden: true },
        { call: "longestChain([0, -2, -1, 7])", expected: "3", hidden: true },
        { call: "longestChain(Array.from({ length: 5000 }, (_, i) => i))", expected: "5000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-1-handshakes",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 10, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 10, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "j selalu mulai setelah i, jadi setiap pasangan dicetak sekali. Jumlahnya (n-1) + (n-2) + ... + 0 = n(n-1)/2. Walaupun kira-kira setengah dari n x n, pertumbuhannya tetap kuadratik.",
      en: "j always starts after i, so each pair is printed once. The count is (n-1) + (n-2) + ... + 0 = n(n-1)/2. It is about half of n x n, but the growth is still quadratic.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      console.log(i, j);
    }
  }
}`,
      call: "work(n)",
      n: 10,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "mixed-problems-1-flip-twice",
    prompt: predict,
    ...varying(
      [1, 1],
      (int) => [int(1, 9), int(1, 4)],
      ([s, d]) => {
        const v = Array.from({ length: 9 }, (_, i) => s + d * i);
        return {
          explanation: {
            id: `Loop pertama menukar setiap pasangan dua kali: sekali saat (i, j) dan sekali lagi saat (j, i). Grid kembali seperti semula, jadi baris output pertama tetap ${v[0]} ${v[1]} ${v[2]}. Loop kedua mulai dari j = i + 1, sehingga tiap pasangan ditukar sekali dan baris menjadi kolom.`,
            en: `The first loop swaps every pair twice: once at (i, j) and again at (j, i). The grid ends up as before, so the first output line is still ${v[0]} ${v[1]} ${v[2]}. The second loop starts at j = i + 1, so each pair is swapped once and rows become columns.`,
          },
          task: {
            type: "output",
            code: `const grid = [[${v[0]}, ${v[1]}, ${v[2]}], [${v[3]}, ${v[4]}, ${v[5]}], [${v[6]}, ${v[7]}, ${v[8]}]];
function swap(i: number, j: number) {
  [grid[i][j], grid[j][i]] = [grid[j][i], grid[i][j]];
}
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) swap(i, j);
}
console.log(grid[0].join(" "));
for (let i = 0; i < 3; i++) {
  for (let j = i + 1; j < 3; j++) swap(i, j);
}
for (const row of grid) console.log(row.join(" "));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "mixed-problems-1-bookings",
    prompt: predict,
    ...varying(
      [4, 3, 2],
      (int) => [int(2, 9), int(2, 9), int(1, 4)],
      ([p, q, more]) => {
        const r = p + more;
        return {
          explanation: {
            id: `change hanya mencatat perubahan: rombongan menambah di hari pertama dan mengurangi sehari setelah hari terakhirnya. Jumlah berjalan dari change memberi banyak tamu tiap hari: ${p}, ${p + q}, ${p + q}, ${q + r}, ${q + r}, ${r}. Dengan cara ini setiap rombongan cukup dua update, berapa pun lamanya.`,
            en: `change only records differences: a group adds on its first day and subtracts on the day after its last one. The running total of change gives the guests on each day: ${p}, ${p + q}, ${p + q}, ${q + r}, ${q + r}, ${r}. This way each group needs only two updates, however long it stays.`,
          },
          task: {
            type: "output",
            code: `const change = [0, 0, 0, 0, 0, 0, 0];
const groups = [[0, 2, ${p}], [1, 4, ${q}], [3, 5, ${r}]];
for (const [first, last, people] of groups) {
  change[first] += people;
  change[last + 1] -= people;
}
console.log(change.join(" "));
let inside = 0;
const daily: number[] = [];
for (let day = 0; day < 6; day++) {
  inside += change[day];
  daily.push(inside);
}
console.log(daily.join(" "));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "mixed-problems-1-mirror-length",
    prompt: {
      id: "Apa hasil kedua pemanggilan ini?",
      en: "What do these two calls return?",
    },
    code: `function mystery(text: string): number {
  const counts = new Map<string, number>();
  for (const ch of text) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let total = 0;
  let single = 0;
  for (const count of counts.values()) {
    total += Math.floor(count / 2) * 2;
    if (count % 2 === 1) single = 1;
  }
  return total + single;
}`,
    choices: [
      { prompt: { id: 'mystery("level")', en: 'mystery("level")' }, options: [{ id: "4", en: "4" }, { id: "5", en: "5" }, { id: "3", en: "3" }] },
      { prompt: { id: 'mystery("aaabbbc")', en: 'mystery("aaabbbc")' }, options: [{ id: "7", en: "7" }, { id: "4", en: "4" }, { id: "5", en: "5" }] },
    ],
    explanation: {
      id: 'Fungsi ini menghitung panjang palindrom terpanjang yang bisa disusun dari huruf-hurufnya. Setiap pasang huruf masuk, dan paling banyak satu huruf tanpa pasangan boleh di tengah. "level" memakai semua 5 huruf. Pada "aaabbbc" ada tiga huruf yang ganjil, tetapi hanya satu yang masuk: 2 + 2 + 1 = 5.',
      en: 'The function finds the length of the longest palindrome that can be built from the letters. Every pair of letters fits, and at most one letter without a partner may sit in the middle. "level" uses all 5 letters. In "aaabbbc" three letters have odd counts, but only one more fits: 2 + 2 + 1 = 5.',
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "mixed-problems-1-last-standing",
    prompt: fill,
    ...varying(
      [4, 2, 7],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Satu suara yang berbeda menghapus satu suara candidate. Saat count 0, suara berikutnya menjadi candidate baru. Karena itu ${b} sempat menjadi candidate. ${c} muncul 4 dari 7 kali, lebih dari setengah, jadi ia yang tersisa di akhir. Cara ini hanya butuh dua variabel, tanpa map.`,
          en: `A different vote cancels one vote of the candidate. When count is 0, the next vote becomes the new candidate. That is why ${b} is the candidate for a while. ${c} occurs 4 out of 7 times, more than half, so it is left at the end. This needs only two variables and no map.`,
        },
        task: {
          type: "trace",
          code: `const votes = [${a}, ${a}, ${c}, ${c}, ${b}, ${c}, ${c}];
let candidate = 0;
let count = 0;
for (const vote of votes) {
  if (count === 0) candidate = vote;
  if (vote === candidate) count++;
  else count--;
  console.log(candidate, count);
}`,
          checkpoints: [
            { line: 8, visit: 3, variables: ["candidate", "count"] },
            { line: 8, visit: 5, variables: ["candidate", "count"] },
            { line: 8, visit: 7, variables: ["candidate", "count"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "mixed-problems-1-three-flips",
    prompt: predict,
    ...varying(
      [1, 1, 2],
      (int) => [int(1, 9), int(1, 4), int(2, 4)],
      ([s, d, k]) => {
        const v = Array.from({ length: 6 }, (_, i) => s + d * i);
        return {
          explanation: {
            id: `Membalik seluruh array membawa ${k} elemen terakhir ke depan, tetapi urutannya terbalik. Dua pembalikan berikutnya membetulkan urutan tiap bagian. Hasil akhirnya: array digeser ${k} langkah ke kanan tanpa array tambahan.`,
            en: `Reversing the whole array brings the last ${k} elements to the front, but in reverse order. The next two reversals repair the order of each part. The end result is the array rotated ${k} steps to the right without a second array.`,
          },
          task: {
            type: "output",
            code: `const a = [${v.join(", ")}];
function flip(from: number, to: number) {
  while (from < to) {
    [a[from], a[to]] = [a[to], a[from]];
    from++;
    to--;
  }
  console.log(a.join(" "));
}
flip(0, a.length - 1);
flip(0, ${k} - 1);
flip(${k}, a.length - 1);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "mixed-problems-1-shift-key",
    prompt: {
      id: 'Dua kata sekelompok kalau yang satu bisa dibuat dari yang lain dengan menggeser semua huruf sejauh langkah yang sama, dan sesudah z kembali ke a. Contohnya "abd", "bce", dan "zac" sekelompok. Kata-kata dikelompokkan dengan map. Key mana yang selalu benar?',
      en: 'Two words are in the same group when one can be made from the other by shifting every letter by the same number of steps, and after z comes a. For example "abd", "bce" and "zac" are one group. The words are grouped with a map. Which key is always correct?',
    },
    choices: [
      {
        prompt: { id: "Key", en: "Key" },
        options: [
          { id: "Huruf-huruf kata itu, diurutkan", en: "The letters of the word, sorted" },
          { id: "Selisih kode tiap huruf dengan huruf sebelumnya, masing-masing % 26", en: "The difference between the code of each letter and the one before, each % 26" },
          { id: "Selisih kode tiap huruf dengan huruf sebelumnya, apa adanya", en: "The difference between the code of each letter and the one before, unchanged" },
          { id: "Selisih itu, masing-masing diubah menjadi (selisih + 26) % 26", en: "Those differences, each turned into (difference + 26) % 26" },
        ],
      },
    ],
    explanation: {
      id: 'Menggeser tidak mengubah jarak antar huruf, asalkan jarak dihitung melingkar. Pada "abd" selisihnya 1 dan 2. Pada "zac" selisih apa adanya -25 dan 2. % 26 tidak menolong, karena -25 % 26 tetap -25. Baru (-25 + 26) % 26 = 1. Huruf yang diurutkan mengelompokkan anagram, bukan geseran.',
      en: 'Shifting does not change the distance between letters, as long as the distance wraps around. "abd" has the differences 1 and 2. "zac" has the plain differences -25 and 2. % 26 does not help, because -25 % 26 is still -25. Only (-25 + 26) % 26 = 1 does. Sorted letters group anagrams, not shifts.',
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "mixed-problems-1-word-pattern",
    prompt: {
      id: "Tulis matchesPattern(pattern, words). Hasilnya true jika setiap huruf di pattern bisa diganti satu kata sehingga menghasilkan words sesuai urutan. Huruf yang sama selalu menjadi kata yang sama, dan huruf yang berbeda menjadi kata yang berbeda. Jika panjang pattern tidak sama dengan banyak words, hasilnya false. Pattern kosong dengan words kosong menghasilkan true.",
      en: "Write matchesPattern(pattern, words). It returns true when every letter of pattern can be replaced by one word so that the result is words, in order. The same letter always becomes the same word, and different letters become different words. When the length of pattern differs from the number of words, the result is false. An empty pattern with no words gives true.",
    },
    starter: `function matchesPattern(pattern: string, words: string[]): boolean {
  return pattern.length === words.length;
}`,
    solution: `function matchesPattern(pattern: string, words: string[]): boolean {
  if (pattern.length !== words.length) return false;
  const wordOf = new Map<string, string>();
  const used = new Set<string>();
  for (let i = 0; i < words.length; i++) {
    const known = wordOf.get(pattern[i]);
    if (known === undefined) {
      if (used.has(words[i])) return false;
      wordOf.set(pattern[i], words[i]);
      used.add(words[i]);
    } else if (known !== words[i]) {
      return false;
    }
  }
  return true;
}`,
    explanation: {
      id: "Aturannya berlaku dua arah. Map dari huruf ke kata menjaga huruf yang sama, dan set berisi kata yang sudah dipakai mencegah dua huruf berbagi satu kata. Hanya memeriksa satu arah akan menerima abba untuk empat kata yang semuanya dog.",
      en: "The rule works in both directions. A map from letter to word keeps equal letters consistent, and a set of used words stops two letters from sharing a word. Checking one direction only would accept abba for four words that are all dog.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'matchesPattern("abba", ["dog", "cat", "cat", "dog"])', expected: "true" },
        { call: 'matchesPattern("abba", ["dog", "cat", "cat", "fish"])', expected: "false" },
        { call: 'matchesPattern("abba", ["dog", "dog", "dog", "dog"])', expected: "false", hidden: true },
        { call: 'matchesPattern("", [])', expected: "true", hidden: true },
        { call: 'matchesPattern("ab", ["sun"])', expected: "false", hidden: true },
        { call: 'matchesPattern("aaa", ["go", "go", "up"])', expected: "false", hidden: true },
        { call: 'matchesPattern("xyz", ["red", "tan", "sky"])', expected: "true", hidden: true },
        { call: 'matchesPattern("abab", ["red", "tan", "tan", "red"])', expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-1-own-seat",
    prompt: {
      id: "Program ini merapikan angka 1 sampai 5. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This program tidies the numbers 1 to 5. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [1, 2, 0],
      (int) => [int(0, 3), int(0, 2), int(0, 1)],
      ([x, y, z]) => {
        const rest = [1, 2, 3, 4];
        const order = [0, ...rest.splice(x, 1), ...rest.splice(y, 1), ...rest.splice(z, 1), ...rest];
        const nums = [0, 0, 0, 0, 0];
        order.forEach((at, i) => (nums[at] = order[(i + 1) % 5] + 1));
        return {
          explanation: {
            id: `Angka v punya tempat di index v - 1. Program mengirim angka di index 0 ke tempatnya dan menerima angka dari sana, berulang-ulang. i baru maju saat index i sudah berisi angkanya sendiri, yaitu i + 1. Di sini dibutuhkan 4 pertukaran, dan setiap pertukaran menaruh satu angka di tempat yang benar, jadi totalnya tetap O(n).`,
            en: `The number v belongs at index v - 1. The program sends the number at index 0 to its place and takes the number from there, again and again. i only moves on when index i holds its own number, i + 1. Here it takes 4 swaps, and each swap puts one number in its correct place, so the total stays O(n).`,
          },
          task: {
            type: "trace",
            code: `const nums = [${nums.join(", ")}];
let i = 0;
while (i < nums.length) {
  const home = nums[i] - 1;
  if (home !== i) {
    [nums[i], nums[home]] = [nums[home], nums[i]];
  } else {
    i++;
  }
}`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["home", "nums"] },
              { line: 6, visit: 2, variables: ["home", "nums"] },
              { line: 6, visit: 3, variables: ["home", "nums"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "mixed-problems-1-shifts-bug",
    prompt: {
      id: "Setiap elemen shifts adalah [mulai, selesai] dengan mulai <= selesai. mergeShifts(shifts) harus menggabungkan rentang yang tumpang tindih atau bersentuhan, lalu mengembalikannya urut menurut waktu mulai. Array kosong menghasilkan array kosong. Kode ini salah untuk sebagian input. Perbaiki.",
      en: "Every element of shifts is [start, end] with start <= end. mergeShifts(shifts) must join ranges that overlap or touch and return them ordered by start time. An empty array gives an empty array. This code is wrong for some inputs. Fix it.",
    },
    starter: `function mergeShifts(shifts: number[][]): number[][] {
  const sorted = [...shifts].sort((a, b) => a[0] - b[0]);
  const result: number[][] = [];
  for (const [start, end] of sorted) {
    const last = result[result.length - 1];
    if (last && start <= last[1]) last[1] = end;
    else result.push([start, end]);
  }
  return result;
}`,
    solution: `function mergeShifts(shifts: number[][]): number[][] {
  const sorted = [...shifts].sort((a, b) => a[0] - b[0]);
  const result: number[][] = [];
  for (const [start, end] of sorted) {
    const last = result[result.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else result.push([start, end]);
  }
  return result;
}`,
    explanation: {
      id: "Setelah diurutkan menurut waktu mulai, sebuah rentang hanya bisa bergabung dengan hasil terakhir. Tetapi rentang baru bisa berada sepenuhnya di dalamnya, sehingga akhirnya tidak boleh dipendekkan. Pakai yang lebih besar dari kedua waktu selesai.",
      en: "After sorting by start time, a range can only join the last result. But the new range may lie completely inside it, so the end must never get shorter. Take the larger of the two end times.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mergeShifts([[1, 3], [2, 6], [8, 9]])", expected: "[[1, 6], [8, 9]]" },
        { call: "mergeShifts([[1, 10], [2, 3]])", expected: "[[1, 10]]" },
        { call: "mergeShifts([[4, 5], [1, 4]])", expected: "[[1, 5]]", hidden: true },
        { call: "mergeShifts([])", expected: "[]", hidden: true },
        { call: "mergeShifts([[5, 6], [1, 9], [2, 3], [7, 8]])", expected: "[[1, 9]]", hidden: true },
        { call: "mergeShifts([[3, 4], [1, 2]])", expected: "[[1, 2], [3, 4]]", hidden: true },
      ],
    },
  },
];

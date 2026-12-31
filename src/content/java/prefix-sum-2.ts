import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "prefix-sum-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const prefixSum2: LevelContent = {
  lesson: {
    level: "prefix-sum-2",
    sections: [
      {
        title: { id: "Mencari selisih yang pas", en: "Looking for the right difference" },
        body: {
          id: "Kamu mencatat total tabungan setiap hari. Hari ini totalnya 50. Kamu ingin tahu sejak kapan tabunganmu bertambah tepat 20. Jawabannya: cari hari saat totalnya 30.\n\nItu inti prefix sum dengan hash map, yaitu `HashMap` di Java. Jumlah sebuah subarray adalah total sekarang dikurangi total lama. Supaya hasilnya `k`, total lama harus sama dengan `total - k`.\n\nDaripada memeriksa semua total lama satu per satu, simpan mereka di `HashMap`. Pencarian di `HashMap` O(1) rata-rata.",
          en: "You write down your total savings every day. Today the total is 50. You want to know since when you have saved exactly 20. The answer: find a day when the total was 30.\n\nThat is the core of prefix sum with a hash map, which is a `HashMap` in Java. The sum of a subarray is the current total minus an earlier total. For the result to be `k`, the earlier total must equal `total - k`.\n\nInstead of checking every earlier total one by one, store them in a `HashMap`. A `HashMap` lookup is O(1) on average.",
        },
      },
      {
        title: { id: "Apa yang disimpan", en: "What to store" },
        body: {
          id: "Kalau soal meminta banyaknya subarray, simpan berapa kali tiap total muncul. Mulai dengan total 0 muncul 1 kali, karena sebelum elemen pertama totalnya 0. `seen.getOrDefault(x, 0)` memberi 0 saat `x` belum pernah ada.\n\nKalau soal meminta subarray terpanjang, simpan index pertama tiap total. Mulai dengan total 0 di index -1. Jangan menimpa index yang sudah ada, karena yang paling awal memberi jarak terjauh.\n\nUrutan di setiap putaran: tambahkan elemen ke `total`, cari `total - k`, baru catat `total`.",
          en: "When the problem asks how many subarrays, store how often each total appeared. Start with total 0 seen once, because the total before the first element is 0. `seen.getOrDefault(x, 0)` gives 0 when `x` was never stored.\n\nWhen it asks for the longest subarray, store the first index of each total. Start with total 0 at index -1. Do not overwrite an existing index, because the earliest one gives the longest distance.\n\nThe order in every turn: add the element to `total`, look up `total - k`, then record `total`.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Program ini menghitung subarray berjumlah 7. Pada putaran pertama `total` = 3 dan tidak ada total -4, jadi `count` tetap 0.\n\nPada putaran kedua `total` = 7. Total 0 ada sekali, jadi `count` = 1. Itu subarray `{3, 4}`.\n\nPada putaran ketiga `total` = 5 dan total -2 tidak ada. Pada putaran keempat `total` = 14. Total 7 ada sekali, jadi `count` = 2. Itu subarray `{-2, 9}`. Program mencetak 2.",
          en: "This program counts subarrays with sum 7. In the first turn `total` = 3 and there is no total -4, so `count` stays 0.\n\nIn the second turn `total` = 7. Total 0 was seen once, so `count` = 1. That is the subarray `{3, 4}`.\n\nIn the third turn `total` = 5 and there is no total -2. In the fourth turn `total` = 14. Total 7 was seen once, so `count` = 2. That is the subarray `{-2, 9}`. The program prints 2.",
        },
        code: `void main() {
    int[] nums = {3, 4, -2, 9};
    Map<Integer, Integer> seen = new HashMap<>();
    seen.put(0, 1);
    int total = 0;
    int count = 0;
    for (int x : nums) {
        total += x;
        count += seen.getOrDefault(total - 7, 0);
        seen.put(total, seen.getOrDefault(total, 0) + 1);
    }
    IO.println(count);
}`,
      },
      {
        title: { id: "Kenapa tidak pakai sliding window", en: "Why not a sliding window" },
        body: {
          id: "Sliding window menganggap jumlah naik saat window membesar dan turun saat mengecil. Angka negatif merusak anggapan itu. Prefix sum dengan `HashMap` tidak butuh anggapan tersebut, jadi bekerja untuk angka positif, nol, dan negatif.\n\nHarganya memori tambahan O(n) untuk `HashMap`. Waktunya O(n) rata-rata, sedangkan mencoba semua awal dan akhir butuh O(n^2).",
          en: "A sliding window assumes the sum grows when the window grows and drops when it shrinks. Negative numbers break that assumption. Prefix sum with a `HashMap` does not need it, so it works with positive, zero and negative numbers.\n\nThe price is O(n) extra memory for the `HashMap`. The time is O(n) on average, while trying every start and end takes O(n^2).",
        },
      },
      {
        title: { id: "Kesalahan dan daftar periksa", en: "Mistakes and checklist" },
        body: {
          id: "Kesalahan yang sering: lupa entry awal untuk total 0, mencatat `total` sebelum mencari, dan memakai `HashSet` saat seharusnya menghitung kemunculan. Kalau total atau banyaknya subarray bisa melewati batas `int`, pakai `long`.\n\nTanyakan: aku butuh jumlah, panjang, atau hanya ada atau tidak? Jawaban itu menentukan value di `HashMap`. Lalu telusuri contoh kecil dengan tangan.",
          en: "Common mistakes: forgetting the starting entry for total 0, recording `total` before looking up, and using a `HashSet` when occurrences must be counted. If the total or the number of subarrays can pass the limit of `int`, use `long`.\n\nAsk: do I need a count, a length or just yes or no? That answer decides the value in the `HashMap`. Then trace a small example by hand.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-prefix-sum-2-count-trace",
      prompt: fill,
      explanation: {
        id: "Di setiap putaran, `count` bertambah sebanyak kemunculan `total - 4` yang sudah tersimpan, baru total saat ini dicatat. Pada elemen kedua `total` = 4 dan 0 sudah ada sekali. Pada elemen keempat `total` = 8, dan 4 sudah tercatat dua kali, jadi `count` naik 2.",
        en: "In each turn, `count` grows by how many times `total - 4` is already stored, and only then is the current total recorded. At the second element `total` = 4 and 0 is stored once. At the fourth element `total` = 8, and 4 has been recorded twice, so `count` rises by 2.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] nums = {1, 3, 0, 4};
    Map<Integer, Integer> seen = new HashMap<>();
    seen.put(0, 1);
    int total = 0;
    int count = 0;
    for (int x : nums) {
        total += x;
        count += seen.getOrDefault(total - 4, 0);
        seen.put(total, seen.getOrDefault(total, 0) + 1);
    }
}`,
        checkpoints: [
          { line: 9, visit: 2, variables: ["total", "count"] },
          { line: 9, visit: 3, variables: ["total", "count"] },
          { line: 9, visit: 4, variables: ["total", "count"] },
        ],
      },
    },
    {
      ...base,
      id: "java-prefix-sum-2-zero",
      prompt: {
        id: "Untuk menghitung subarray dengan jumlah `k`, kenapa `HashMap` diawali dengan `seen.put(0, 1)`?",
        en: "When counting subarrays with sum `k`, why does the `HashMap` start with `seen.put(0, 1)`?",
      },
      choices: [
        {
          prompt: { id: "Alasan", en: "Reason" },
          options: [
            { id: "Agar subarray yang mulai dari index 0 ikut terhitung", en: "So subarrays starting at index 0 are counted" },
            { id: "Agar subarray kosong dihitung sebagai jawaban", en: "So the empty subarray is counted as an answer" },
            { id: "Karena `getOrDefault` tidak bisa dipakai pada `HashMap` kosong", en: "Because `getOrDefault` cannot be used on an empty `HashMap`" },
            { id: "Agar angka negatif bisa ditangani", en: "So negative numbers can be handled" },
          ],
        },
      ],
      explanation: {
        id: "Sebelum elemen pertama, running total adalah 0. Saat `total` sama dengan `k`, pencarian `total - k` = 0 harus menemukan titik itu. Tanpa entry awal, subarray dari index 0 terlewat.",
        en: "Before the first element the running total is 0. When `total` equals `k`, the lookup of `total - k` = 0 has to find that point. Without the starting entry, subarrays from index 0 are missed.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-prefix-sum-2-zero-sum",
      prompt: predict,
      explanation: {
        id: "Kalau running total yang sama muncul lagi, elemen di antara keduanya berjumlah 0. `HashMap` hanya menyimpan index pertama. Total 4 muncul di index 0 dan 2, sedangkan total 0 pada awalnya disimpan di index -1 dan muncul lagi di index 3 dan 5.",
        en: "When the same running total appears again, the elements in between add up to 0. The `HashMap` keeps only the first index. Total 4 appears at indexes 0 and 2, while total 0 is stored at index -1 from the start and appears again at indexes 3 and 5.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] nums = {4, 2, -2, -4, 3, -3};
    Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    int total = 0;
    for (int i = 0; i < nums.length; i++) {
        total += nums[i];
        if (first.containsKey(total)) {
            IO.println((first.get(total) + 1) + " " + i);
        } else {
            first.put(total, i);
        }
    }
}`,
      },
    },
    {
      ...base,
      id: "java-prefix-sum-2-longest-trace",
      prompt: fill,
      explanation: {
        id: "Index hanya disimpan saat `total` belum pernah ada (`putIfAbsent`), sehingga jaraknya sepanjang mungkin. Pada `i` = 2, `total` = 4 dan `total - 4` = 0 ada di index -1, jadi panjangnya 3. Pada `i` = 3 panjangnya hanya 2. Pada `i` = 4, `total` = 4 lagi, jadi panjangnya 5.",
        en: "An index is stored only when `total` is new (`putIfAbsent`), so the distance is as long as possible. At `i` = 2, `total` = 4 and `total - 4` = 0 sits at index -1, so the length is 3. At `i` = 3 the length is only 2. At `i` = 4, `total` = 4 again, so the length is 5.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] nums = {-1, 2, 3, 1, -1};
    Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    int total = 0;
    int best = 0;
    for (int i = 0; i < nums.length; i++) {
        total += nums[i];
        if (first.containsKey(total - 4)) {
            best = Math.max(best, i - first.get(total - 4));
        }
        first.putIfAbsent(total, i);
    }
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["total", "best"] },
          { line: 10, visit: 2, variables: ["total", "best"] },
          { line: 10, visit: 3, variables: ["total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "java-prefix-sum-2-count",
      prompt: {
        id: "Tulis `countSubarrays(int[] nums, int k)` yang mengembalikan banyaknya subarray berurutan dan tidak kosong yang jumlahnya tepat `k`. Angka boleh negatif atau 0, dan semua total muat di `int`. Panjang `nums` paling banyak 8000. Solusimu harus O(n) rata-rata. Mencoba semua pasangan awal dan akhir akan melewati batas operasi pada input besar.",
        en: "Write `countSubarrays(int[] nums, int k)`, which returns how many non-empty consecutive subarrays add up to exactly `k`. Numbers may be negative or 0, and every total fits in an `int`. `nums` has at most 8000 elements. Your solution must be O(n) on average. Trying every pair of start and end will exceed the operation limit on large input.",
      },
      starter: `int countSubarrays(int[] nums, int k) {
    return 0;
}`,
      solution: `int countSubarrays(int[] nums, int k) {
    Map<Integer, Integer> seen = new HashMap<>();
    seen.put(0, 1);
    int total = 0;
    int count = 0;
    for (int x : nums) {
        total += x;
        count += seen.getOrDefault(total - k, 0);
        seen.put(total, seen.getOrDefault(total, 0) + 1);
    }
    return count;
}`,
      explanation: {
        id: "Subarray berjumlah `k` ada setiap kali running total lama sama dengan `total - k`. Simpan berapa kali tiap total muncul, bukan hanya ada atau tidak. Cari dulu, baru catat, supaya subarray kosong tidak terhitung saat `k` = 0.",
        en: "A subarray with sum `k` exists for every earlier running total equal to `total - k`. Store how often each total appeared, not just whether it did. Look up first and record afterwards, so the empty subarray is not counted when `k` = 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countSubarrays(new int[]{1, 1, 1}, 2)", expected: "2" },
          { call: "countSubarrays(new int[]{3, 4}, 9)", expected: "0" },
          { call: "countSubarrays(new int[]{}, 0)", expected: "0", hidden: true },
          { call: "countSubarrays(new int[]{5}, 5)", expected: "1", hidden: true },
          { call: "countSubarrays(new int[]{0, 0, 0}, 0)", expected: "6", hidden: true },
          { call: "countSubarrays(new int[]{1, -1, 1, -1}, -1)", expected: "3", hidden: true },
          { call: "countSubarrays(IntStream.range(0, 8000).map(i -> 1).toArray(), 4000)", expected: "4001", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-prefix-sum-2-balanced",
      prompt: {
        id: "`bits` hanya berisi 0 dan 1. Tulis `longestBalanced(int[] bits)` yang mengembalikan panjang subarray berurutan terpanjang dengan jumlah 0 dan 1 yang sama. Kalau tidak ada, kembalikan 0.",
        en: "`bits` holds only 0 and 1. Write `longestBalanced(int[] bits)`, which returns the length of the longest consecutive subarray with as many 0s as 1s. Return 0 when there is none.",
      },
      starter: `int longestBalanced(int[] bits) {
    return 0;
}`,
      solution: `int longestBalanced(int[] bits) {
    Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    int total = 0;
    int best = 0;
    for (int i = 0; i < bits.length; i++) {
        total += bits[i] == 1 ? 1 : -1;
        if (first.containsKey(total)) {
            best = Math.max(best, i - first.get(total));
        } else {
            first.put(total, i);
        }
    }
    return best;
}`,
      explanation: {
        id: "Anggap 0 sebagai -1. Subarray seimbang berarti jumlahnya 0, yaitu running total yang sama muncul dua kali. Simpan index pertama tiap total, dan mulai dengan total 0 di index -1.",
        en: "Treat 0 as -1. A balanced subarray then adds up to 0, meaning the same running total appears twice. Store the first index of each total, and start with total 0 at index -1.",
      },
      task: {
        type: "code",
        tests: [
          { call: "longestBalanced(new int[]{0, 1, 1})", expected: "2" },
          { call: "longestBalanced(new int[]{1, 0, 0, 1})", expected: "4" },
          { call: "longestBalanced(new int[]{})", expected: "0", hidden: true },
          { call: "longestBalanced(new int[]{0, 0, 0})", expected: "0", hidden: true },
          { call: "longestBalanced(new int[]{1, 1, 0, 0, 1, 1, 1})", expected: "4", hidden: true },
          { call: "longestBalanced(new int[]{0, 0, 1, 0, 1, 1})", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-prefix-sum-2-record-order",
      prompt: predict,
      ...varying(
        [2, 5, 1],
        (int) => [int(1, 9), int(1, 9), int(0, 3)],
        ([a, extra, zeros]) => {
          const nums = [a, -a, ...Array<number>(zeros).fill(0), a + extra];
          const right = ((zeros + 2) * (zeros + 1)) / 2;
          return {
            explanation: {
              id: `Yang dicari subarray berjumlah 0, jadi yang dibaca adalah total yang sama dengan \`total\`. \`right\` membaca dulu baru mencatat, hasilnya ${right}. \`wrong\` mencatat dulu, sehingga di setiap putaran total saat ini menemukan dirinya sendiri. Itu menambah satu subarray kosong per elemen: ${right} + ${nums.length} = ${right + nums.length}.`,
              en: `We look for subarrays with sum 0, so the total we read is \`total\` itself. \`right\` reads first and records afterwards, giving ${right}. \`wrong\` records first, so in every turn the current total finds itself. That adds one empty subarray per element: ${right} + ${nums.length} = ${right + nums.length}.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] nums = {${nums.join(", ")}};
    Map<Integer, Integer> early = new HashMap<>();
    Map<Integer, Integer> late = new HashMap<>();
    early.put(0, 1);
    late.put(0, 1);
    int total = 0;
    int right = 0;
    int wrong = 0;
    for (int x : nums) {
        total += x;
        right += early.getOrDefault(total, 0);
        early.put(total, early.getOrDefault(total, 0) + 1);
        late.put(total, late.getOrDefault(total, 0) + 1);
        wrong += late.get(total);
    }
    IO.println(right + " " + wrong);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-2-set-exists",
      prompt: predict,
      ...varying(
        [5, 4, 2, 3],
        (int) => [int(1, 9), int(1, 9), int(1, 5), int(1, 5)],
        ([b, c, p, q]) => {
          const k = b + c;
          const total = k + p + b + c;
          return {
            explanation: {
              id: `Di index 2, \`total\` = ${total} dan \`total - ${k}\` = ${total - k} sudah ada di \`seen\`, jadi elemen index 1 sampai 2 berjumlah ${k}. Tidak ada putaran lain yang cocok. Kalau pertanyaannya hanya ada atau tidak, \`HashSet\` sudah cukup.`,
              en: `At index 2, \`total\` = ${total} and \`total - ${k}\` = ${total - k} is already in \`seen\`, so the elements at index 1 to 2 add up to ${k}. No other turn matches. When the question is only yes or no, a \`HashSet\` is enough.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] nums = {${k + p}, ${b}, ${c}, ${k + q}};
    Set<Integer> seen = new HashSet<>();
    seen.add(0);
    int total = 0;
    for (int i = 0; i < nums.length; i++) {
        total += nums[i];
        if (seen.contains(total - ${k})) {
            IO.println(i + " " + total);
        }
        seen.add(total);
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-2-overwrite",
      prompt: predict,
      ...varying(
        [3, 4, 2],
        (int) => [int(1, 9), int(1, 5), int(1, 4)],
        ([x, extra, zeros]) => {
          const k = x + extra;
          const nums = [x, ...Array<number>(zeros).fill(0), k];
          return {
            explanation: {
              id: `Total ${x} muncul ${zeros + 1} kali. \`first\` menyimpan index pertamanya, yaitu 0, sehingga di akhir panjangnya ${zeros + 1}. \`last\` menimpanya sampai index ${zeros}, sehingga hanya mendapat 1. Untuk subarray terpanjang, jangan timpa index yang sudah ada.`,
              en: `The total ${x} appears ${zeros + 1} times. \`first\` keeps its first index, 0, so at the end the length is ${zeros + 1}. \`last\` overwrites it up to index ${zeros}, so it only gets 1. For the longest subarray, do not overwrite an existing index.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] nums = {${nums.join(", ")}};
    Map<Integer, Integer> first = new HashMap<>();
    Map<Integer, Integer> last = new HashMap<>();
    first.put(0, -1);
    last.put(0, -1);
    int total = 0;
    int a = 0;
    int b = 0;
    for (int i = 0; i < nums.length; i++) {
        total += nums[i];
        if (first.containsKey(total - ${k})) {
            a = Math.max(a, i - first.get(total - ${k}));
        }
        if (last.containsKey(total - ${k})) {
            b = Math.max(b, i - last.get(total - ${k}));
        }
        first.putIfAbsent(total, i);
        last.put(total, i);
    }
    IO.println(a + " " + b);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-2-odd-count",
      prompt: {
        id: "Program ini menghitung subarray yang berisi tepat 2 angka ganjil. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program counts the subarrays that hold exactly 2 odd numbers. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 1, 7, 1, 5, 8],
        (int) => [int(0, 2), int(0, 1), int(0, 4) * 2 + 1, int(0, 4) * 2 + 1, int(0, 4) * 2 + 1, int(1, 5) * 2],
        ([lead, lastOdd, p, q, r, even]) => {
          const nums = [...[even + 2, even + 4].slice(0, lead), p, even, q, r, lastOdd ? p + 2 : even + 6];
          return {
            explanation: {
              id: `\`x % 2\` bernilai 1 untuk angka ganjil positif, jadi \`total\` adalah banyaknya angka ganjil sejauh ini. Yang ditambahkan ke \`count\` adalah berapa kali \`total - 2\` pernah muncul, bisa lebih dari 1. Di checkpoint kedua, total 1 sudah tercatat dua kali, jadi \`count\` naik 2.`,
              en: `\`x % 2\` is 1 for a positive odd number, so \`total\` is how many odd numbers there are so far. What is added to \`count\` is how often \`total - 2\` has appeared, which can be more than 1. At the second checkpoint the total 1 has been recorded twice, so \`count\` rises by 2.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] nums = {${nums.join(", ")}};
    Map<Integer, Integer> seen = new HashMap<>();
    seen.put(0, 1);
    int total = 0;
    int count = 0;
    for (int x : nums) {
        total += x % 2;
        count += seen.getOrDefault(total - 2, 0);
        seen.put(total, seen.getOrDefault(total, 0) + 1);
    }
}`,
              checkpoints: [
                { line: 9, visit: lead + 3, variables: ["total", "count"] },
                { line: 9, visit: lead + 4, variables: ["total", "count"] },
                { line: 9, visit: lead + 5, variables: ["total", "count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-2-shortest",
      prompt: {
        id: "Program ini mencari subarray TERPENDEK berjumlah k, jadi \`HashMap\` menyimpan index terakhir tiap total. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program looks for the SHORTEST subarray with sum k, so the \`HashMap\` keeps the last index of each total. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 3, 6, 1],
        (int) => [int(1, 2), int(3, 9), int(3, 9), int(1, 5)],
        ([b, c, d, extra]) => {
          const k = c + d;
          const a = k + extra;
          return {
            explanation: {
              id: `Total ${a} muncul di index 0 dan lagi di index 2, dan yang baru menimpa yang lama. Di index 4, \`total - ${k}\` = ${a}, jadi panjangnya 4 - 2 = 2. Dengan index pertama hasilnya 4, terlalu panjang.`,
              en: `The total ${a} appears at index 0 and again at index 2, and the newer one overwrites the older one. At index 4, \`total - ${k}\` = ${a}, so the length is 4 - 2 = 2. With the first index it would be 4, which is too long.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] nums = {${a}, ${b}, ${-b}, ${c}, ${d}};
    Map<Integer, Integer> last = new HashMap<>();
    last.put(0, -1);
    int total = 0;
    int best = nums.length + 1;
    for (int i = 0; i < nums.length; i++) {
        total += nums[i];
        if (last.containsKey(total - ${k})) {
            best = Math.min(best, i - last.get(total - ${k}));
        }
        last.put(total, i);
    }
}`,
              checkpoints: [
                { line: 12, visit: 3, variables: ["total", "best"] },
                { line: 12, visit: 4, variables: ["total", "best"] },
                { line: 12, visit: 5, variables: ["total", "best"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-2-what-to-store",
      prompt: {
        id: "Kamu memakai running total untuk mencari subarray berjumlah \`k\`. Pilih isi paling hemat yang cukup untuk tiap soal.",
        en: "You use a running total to find subarrays with sum \`k\`. Pick the smallest thing that is enough to store for each problem.",
      },
      choices: [
        {
          prompt: { id: "Apakah ada subarray berjumlah \`k\`?", en: "Is there any subarray with sum \`k\`?" },
          options: [
            { id: "\`HashSet\` berisi total", en: "A \`HashSet\` of totals" },
            { id: "\`HashMap\` dari total ke banyaknya kemunculan", en: "A \`HashMap\` from total to how often it appeared" },
            { id: "\`HashMap\` dari total ke index pertama", en: "A \`HashMap\` from total to its first index" },
            { id: "Satu variabel berisi total sebelumnya", en: "One variable with the previous total" },
          ],
        },
        {
          prompt: { id: "Berapa panjang subarray terpanjang berjumlah \`k\`?", en: "How long is the longest subarray with sum \`k\`?" },
          options: [
            { id: "\`HashSet\` berisi total", en: "A \`HashSet\` of totals" },
            { id: "\`HashMap\` dari total ke banyaknya kemunculan", en: "A \`HashMap\` from total to how often it appeared" },
            { id: "\`HashMap\` dari total ke index pertama", en: "A \`HashMap\` from total to its first index" },
            { id: "\`HashMap\` dari total ke index terakhir", en: "A \`HashMap\` from total to its last index" },
          ],
        },
      ],
      explanation: {
        id: "Soal ada atau tidak hanya butuh tahu total lama pernah muncul, jadi \`HashSet\` cukup. Panjang butuh posisi, dan posisi pertama memberi jarak terjauh. Satu total sebelumnya tidak cukup, karena awal subarray bisa di mana saja.",
        en: "A yes or no problem only needs to know that an earlier total appeared, so a \`HashSet\` is enough. A length needs a position, and the first one gives the longest distance. One previous total is not enough, because the subarray can start anywhere.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "java-prefix-sum-2-boundaries",
      prompt: {
        id: "Running total tepat setelah index 3 adalah 14. Setelah index 5 totalnya juga 14, dan setelah index 9 totalnya 21.",
        en: "The running total right after index 3 is 14. After index 5 it is also 14, and after index 9 it is 21.",
      },
      choices: [
        {
          prompt: { id: "Rentang mana yang pasti berjumlah 0?", en: "Which range surely adds up to 0?" },
          options: [
            { id: "Index 4 sampai 5", en: "Index 4 to 5" },
            { id: "Index 3 sampai 5", en: "Index 3 to 5" },
            { id: "Index 3 sampai 4", en: "Index 3 to 4" },
            { id: "Index 4 sampai 6", en: "Index 4 to 6" },
          ],
        },
        {
          prompt: { id: "Berapa jumlah index 6 sampai 9?", en: "What do indexes 6 to 9 add up to?" },
          options: [
            { id: "7", en: "7" },
            { id: "21", en: "21" },
            { id: "35", en: "35" },
          ],
        },
      ],
      explanation: {
        id: "Selisih dua total adalah jumlah elemen SETELAH posisi total lama sampai posisi total baru. 14 - 14 = 0 untuk index 4 sampai 5, dan 21 - 14 = 7 untuk index 6 sampai 9. Kesalahan umum adalah ikut menghitung elemen di posisi total lama.",
        en: "The difference of two totals is the sum of the elements AFTER the earlier position up to the later one. 14 - 14 = 0 for index 4 to 5, and 21 - 14 = 7 for index 6 to 9. The common mistake is to include the element at the earlier position.",
      },
      task: { type: "choice", answers: [0, 0] },
    },
    {
      ...base,
      id: "java-prefix-sum-2-longest-code",
      prompt: {
        id: "Tulis \`longestWithSum(int[] nums, int k)\` yang mengembalikan panjang subarray berurutan dan tidak kosong terpanjang yang jumlahnya tepat \`k\`, atau 0 jika tidak ada. Angka boleh negatif atau 0, dan semua total muat di \`int\`. Panjang \`nums\` paling banyak 8000. Solusimu harus O(n) rata-rata.",
        en: "Write \`longestWithSum(int[] nums, int k)\`, which returns the length of the longest non-empty consecutive subarray adding up to exactly \`k\`, or 0 when there is none. Numbers may be negative or 0, and every total fits in an \`int\`. \`nums\` has at most 8000 elements. Your solution must be O(n) on average.",
      },
      starter: `int longestWithSum(int[] nums, int k) {
    return 0;
}`,
      solution: `int longestWithSum(int[] nums, int k) {
    Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    int total = 0;
    int best = 0;
    for (int i = 0; i < nums.length; i++) {
        total += nums[i];
        if (first.containsKey(total - k)) {
            best = Math.max(best, i - first.get(total - k));
        }
        first.putIfAbsent(total, i);
    }
    return best;
}`,
      explanation: {
        id: "Simpan index pertama tiap total, mulai dengan total 0 di index -1. Di tiap posisi, cari \`total - k\` dan bandingkan jaraknya. \`putIfAbsent\` menjaga index yang sudah ada.",
        en: "Store the first index of each total, starting with total 0 at index -1. At each position look up \`total - k\` and compare the distance. \`putIfAbsent\` keeps an existing index.",
      },
      task: {
        type: "code",
        tests: [
          { call: "longestWithSum(new int[]{1, 2, 1, 1, 1}, 3)", expected: "3" },
          { call: "longestWithSum(new int[]{5, 1}, 3)", expected: "0" },
          { call: "longestWithSum(new int[]{}, 0)", expected: "0", hidden: true },
          { call: "longestWithSum(new int[]{2, -2, 2, -2}, 0)", expected: "4", hidden: true },
          { call: "longestWithSum(new int[]{-3, 1, 1, 1}, -1)", expected: "3", hidden: true },
          { call: "longestWithSum(IntStream.range(0, 8000).map(i -> 1).toArray(), 4000)", expected: "4000", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-prefix-sum-2-fix-equal-bits",
      prompt: {
        id: "\`bits\` hanya berisi 0 dan 1, paling banyak 8000 elemen. \`countEqual(int[] bits)\` harus mengembalikan BANYAKNYA subarray berurutan dan tidak kosong dengan jumlah 0 dan 1 yang sama. Kode ini menghitung terlalu sedikit. Perbaiki. Solusimu harus O(n) rata-rata.",
        en: "\`bits\` holds only 0 and 1, at most 8000 elements. \`countEqual(int[] bits)\` must return HOW MANY non-empty consecutive subarrays have as many 0s as 1s. This code counts too few. Fix it. Your solution must be O(n) on average.",
      },
      starter: `int countEqual(int[] bits) {
    Set<Integer> seen = new HashSet<>();
    seen.add(0);
    int total = 0;
    int count = 0;
    for (int bit : bits) {
        total += bit == 1 ? 1 : -1;
        if (seen.contains(total)) {
            count++;
        }
        seen.add(total);
    }
    return count;
}`,
      solution: `int countEqual(int[] bits) {
    Map<Integer, Integer> seen = new HashMap<>();
    seen.put(0, 1);
    int total = 0;
    int count = 0;
    for (int bit : bits) {
        total += bit == 1 ? 1 : -1;
        count += seen.getOrDefault(total, 0);
        seen.put(total, seen.getOrDefault(total, 0) + 1);
    }
    return count;
}`,
      explanation: {
        id: "Setiap kemunculan lama dari total yang sama adalah satu awal subarray yang berbeda. \`HashSet\` hanya memberi paling banyak 1 per posisi, jadi simpan banyaknya kemunculan di \`HashMap\`.",
        en: "Every earlier appearance of the same total is one more possible start. A \`HashSet\` gives at most 1 per position, so store the number of appearances in a \`HashMap\`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countEqual(new int[]{0, 1, 0, 1})", expected: "4" },
          { call: "countEqual(new int[]{1, 1, 1})", expected: "0" },
          { call: "countEqual(new int[]{})", expected: "0", hidden: true },
          { call: "countEqual(new int[]{1, 0, 1, 0, 1, 0})", expected: "9", hidden: true },
          { call: "countEqual(new int[]{0, 0, 1, 1})", expected: "2", hidden: true },
          { call: "countEqual(IntStream.range(0, 8000).map(i -> i % 2).toArray())", expected: "16000000", hidden: true },
        ],
      },
    },
  ],
};

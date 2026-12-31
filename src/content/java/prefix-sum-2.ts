import type { LevelContent } from "../types";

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
  ],
};

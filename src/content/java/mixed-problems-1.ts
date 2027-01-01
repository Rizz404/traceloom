import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "mixed-problems-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

const questions: Question[] = [
  {
    ...base,
    id: "java-mixed-problems-1-lonely-letter",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Pola ini adalah menghitung frekuensi dengan `HashMap`. Loop pertama menghitung semua huruf, lalu loop kedua mengikuti urutan teks. \"t\" dan \"o\" muncul lebih dari sekali, jadi huruf pertama yang hanya muncul sekali adalah \"m\" di index 2.",
      en: "The pattern is frequency counting with a `HashMap`. The first loop counts every letter, then the second follows the order of the text. \"t\" and \"o\" occur more than once, so the first letter that occurs once is \"m\" at index 2.",
    },
    task: {
      type: "output",
      code: `void main() {
    String text = "tomato tea";
    Map<Character, Integer> counts = new HashMap<>();
    for (char ch : text.toCharArray()) {
        counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    }
    for (int i = 0; i < text.length(); i++) {
        if (counts.get(text.charAt(i)) == 1) {
            IO.println(i + " " + text.charAt(i));
            break;
        }
    }
    IO.println(counts.get('t') + " " + counts.get('a'));
}`,
    },
  },
  {
    ...base,
    id: "java-mixed-problems-1-mystery",
    prompt: {
      id: "Apa hasil mystery(new int[]{8, 3, 8, 8, 3, 5, 1, 5})?",
      en: "What does mystery(new int[]{8, 3, 8, 8, 3, 5, 1, 5}) return?",
    },
    code: `int mystery(int[] a) {
    int write = 0;
    Set<Integer> seen = new HashSet<>();
    for (int value : a) {
        if (seen.add(value)) {
            a[write] = value;
            write++;
        }
    }
    return write;
}

void main() {
}`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "8", en: "8" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Ini pola dua pointer searah: loop membaca semua elemen, `write` hanya maju untuk nilai yang baru. `seen.add` mengembalikan `true` hanya untuk nilai yang belum ada. Nilai berbeda adalah 8, 3, 5, dan 1, jadi hasilnya 4.",
      en: "This is the same direction two pointers pattern: the loop reads every element and `write` moves only for a new value. `seen.add` returns `true` only for a value not there yet. The distinct values are 8, 3, 5 and 1, so the result is 4.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "java-mixed-problems-1-shuffled-words",
    prompt: {
      id: "Dua kata sekelompok kalau huruf-hurufnya sama persis dengan jumlah yang sama, hanya urutannya boleh berbeda. Tulis countGroups(words) yang mengembalikan banyaknya kelompok. Semua kata berisi huruf kecil a sampai z dan bisa kosong.",
      en: "Two words are in the same group when they have exactly the same letters the same number of times, in any order. Write countGroups(words), which returns how many groups there are. All words use lowercase a to z and may be empty.",
    },
    starter: `int countGroups(String[] words) {
    return words.length;
}`,
    solution: `int countGroups(String[] words) {
    Set<String> keys = new HashSet<>();
    for (String word : words) {
        char[] letters = word.toCharArray();
        Arrays.sort(letters);
        keys.add(new String(letters));
    }
    return keys.size();
}`,
    explanation: {
      id: "Buat key yang sama untuk kata sekelompok: ubah kata menjadi `char[]`, urutkan, lalu buat `String` baru. Hitung key yang berbeda dengan `HashSet`. Jangan menyimpan `char[]` di set, karena array dibandingkan menurut identitasnya, bukan isinya.",
      en: "Build one key shared by words of a group: turn the word into a `char[]`, sort it, then make a new `String`. Count distinct keys with a `HashSet`. Do not put the `char[]` in the set, because arrays are compared by identity, not by content.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'countGroups(new String[]{"tea", "ate", "bat"})', expected: "2" },
        { call: 'countGroups(new String[]{"a", "b", "c"})', expected: "3" },
        { call: 'countGroups(new String[]{"aab", "abb", "baa"})', expected: "2", hidden: true },
        { call: "countGroups(new String[]{})", expected: "0", hidden: true },
        { call: 'countGroups(new String[]{"", "", "z"})', expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-mixed-problems-1-best-gap",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Ini satu kali jalan sambil mengingat nilai terkecil sejauh ini. `best` adalah selisih terbesar antara harga sekarang dan `low`. Saat `low` turun menjadi 2, `best` yang lama tetap disimpan.",
      en: "This is a single pass that remembers the smallest value so far. `best` is the largest difference between the current price and `low`. When `low` drops to 2, the old `best` is kept.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[] prices = {12, 5, 9, 2, 11};
    int low = prices[0];
    int best = 0;
    for (int i = 1; i < prices.length; i++) {
        best = Math.max(best, prices[i] - low);
        low = Math.min(low, prices[i]);
    }
}`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["low", "best"] },
        { line: 7, visit: 3, variables: ["low", "best"] },
        { line: 7, visit: 4, variables: ["low", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "java-mixed-problems-1-longest-chain",
    prompt: {
      id: "Tulis longestChain(nums) yang mengembalikan panjang deret bilangan bulat berurutan terpanjang (misalnya 4, 5, 6) yang semua nilainya ada di nums. Posisi di array tidak penting dan duplikat dihitung sekali. Array kosong menghasilkan 0. nums berisi paling banyak 5000 angka, masing-masing dari -1000000 sampai 1000000. Solusimu harus O(n log n) atau lebih cepat. Solusi O(n^2) akan melewati batas operasi pada input besar.",
      en: "Write longestChain(nums), which returns the length of the longest run of consecutive integers (such as 4, 5, 6) whose values all appear in nums. Their positions do not matter and duplicates count once. An empty array gives 0. nums holds at most 5000 numbers, each from -1000000 to 1000000. Your solution must be O(n log n) or faster. An O(n^2) solution will exceed the operation limit on large input.",
    },
    starter: `int longestChain(int[] nums) {
    return 0;
}`,
    solution: `int longestChain(int[] nums) {
    Set<Integer> values = new HashSet<>();
    for (int x : nums) values.add(x);
    int best = 0;
    for (int x : values) {
        if (values.contains(x - 1)) continue;
        int length = 1;
        while (values.contains(x + length)) length++;
        best = Math.max(best, length);
    }
    return best;
}`,
    explanation: {
      id: "Masukkan semua nilai ke `HashSet`, lalu mulai menghitung hanya dari nilai yang tidak punya x - 1. Setiap nilai dikunjungi paling banyak dua kali, jadi rata-rata O(n). Mengurutkan salinan array lalu memindai juga benar, dengan O(n log n).",
      en: "Put every value in a `HashSet`, then start counting only from values without x - 1. Each value is visited at most twice, so it is O(n) on average. Sorting a copy of the array and scanning is also correct, at O(n log n).",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestChain(new int[]{30, 4, 6, 5})", expected: "3" },
        { call: "longestChain(new int[]{1, 3, 5})", expected: "1" },
        { call: "new int[]{longestChain(new int[]{}), longestChain(new int[]{9})}", expected: "new int[]{0, 1}", hidden: true },
        { call: "longestChain(new int[]{2, 2, 3, 3})", expected: "2", hidden: true },
        { call: "longestChain(new int[]{0, -2, -1, 7})", expected: "3", hidden: true },
        { call: "longestChain(IntStream.range(0, 5000).toArray())", expected: "5000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-mixed-problems-1-handshakes",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 14, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 14, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "j selalu mulai setelah i, jadi setiap pasangan dicetak sekali. Jumlahnya (n-1) + (n-2) + ... + 0 = n(n-1)/2. Walaupun kira-kira setengah dari n x n, pertumbuhannya tetap kuadratik.",
      en: "j always starts after i, so each pair is printed once. The count is (n-1) + (n-2) + ... + 0 = n(n-1)/2. It is about half of n x n, but the growth is still quadratic.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            IO.println(i + " " + j);
        }
    }
}`,
      call: "work(n)",
      n: 14,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "java-mixed-problems-1-flip-twice",
    prompt: predict,
    ...varying(
      [3, 1],
      (int) => [int(1, 9), int(1, 4)],
      ([s, d]) => {
        const v = Array.from({ length: 9 }, (_, i) => s + d * i);
        return {
          explanation: {
            id: `Loop pertama menukar setiap pasangan dua kali: sekali saat (i, j) dan sekali lagi saat (j, i). Grid kembali seperti semula, jadi baris output pertama tetap [${v[0]}, ${v[1]}, ${v[2]}]. Loop kedua mulai dari j = i + 1, sehingga tiap pasangan ditukar sekali dan baris menjadi kolom.`,
            en: `The first loop swaps every pair twice: once at (i, j) and again at (j, i). The grid ends up as before, so the first output line is still [${v[0]}, ${v[1]}, ${v[2]}]. The second loop starts at j = i + 1, so each pair is swapped once and rows become columns.`,
          },
          task: {
            type: "output",
            code: `int[][] grid = {{${v[0]}, ${v[1]}, ${v[2]}}, {${v[3]}, ${v[4]}, ${v[5]}}, {${v[6]}, ${v[7]}, ${v[8]}}};

void swap(int i, int j) {
    int temp = grid[i][j];
    grid[i][j] = grid[j][i];
    grid[j][i] = temp;
}

void main() {
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) swap(i, j);
    }
    IO.println(Arrays.toString(grid[0]));
    for (int i = 0; i < 3; i++) {
        for (int j = i + 1; j < 3; j++) swap(i, j);
    }
    for (int[] row : grid) IO.println(Arrays.toString(row));
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-mixed-problems-1-bookings",
    prompt: predict,
    ...varying(
      [3, 6, 2],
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
            code: `void main() {
    int[] change = new int[7];
    int[][] groups = {{0, 2, ${p}}, {1, 4, ${q}}, {3, 5, ${r}}};
    for (int[] group : groups) {
        change[group[0]] += group[2];
        change[group[1] + 1] -= group[2];
    }
    IO.println(Arrays.toString(change));
    int inside = 0;
    int[] daily = new int[6];
    for (int day = 0; day < 6; day++) {
        inside += change[day];
        daily[day] = inside;
    }
    IO.println(Arrays.toString(daily));
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-mixed-problems-1-mirror-length",
    prompt: {
      id: "Apa hasil kedua pemanggilan ini?",
      en: "What do these two calls return?",
    },
    code: `int mystery(String text) {
    Map<Character, Integer> counts = new HashMap<>();
    for (char ch : text.toCharArray()) counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    int total = 0;
    int single = 0;
    for (int count : counts.values()) {
        total += count / 2 * 2;
        if (count % 2 == 1) single = 1;
    }
    return total + single;
}

void main() {
}`,
    choices: [
      { prompt: { id: 'mystery("radar")', en: 'mystery("radar")' }, options: [{ id: "4", en: "4" }, { id: "5", en: "5" }, { id: "3", en: "3" }] },
      { prompt: { id: 'mystery("gggmmmt")', en: 'mystery("gggmmmt")' }, options: [{ id: "7", en: "7" }, { id: "4", en: "4" }, { id: "5", en: "5" }] },
    ],
    explanation: {
      id: 'Fungsi ini menghitung panjang palindrom terpanjang yang bisa disusun dari huruf-hurufnya. Setiap pasang huruf masuk, dan paling banyak satu huruf tanpa pasangan boleh di tengah. "radar" memakai semua 5 huruf. Pada "gggmmmt" ada tiga huruf yang ganjil, tetapi hanya satu yang masuk: 2 + 2 + 1 = 5.',
      en: 'The function finds the length of the longest palindrome that can be built from the letters. Every pair of letters fits, and at most one letter without a partner may sit in the middle. "radar" uses all 5 letters. In "gggmmmt" three letters have odd counts, but only one more fits: 2 + 2 + 1 = 5.',
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "java-mixed-problems-1-last-standing",
    prompt: fill,
    ...varying(
      [2, 6, 9],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Satu suara yang berbeda menghapus satu suara candidate. Saat count 0, suara berikutnya menjadi candidate baru. Karena itu ${b} sempat menjadi candidate. ${c} muncul 4 dari 7 kali, lebih dari setengah, jadi ia yang tersisa di akhir. Cara ini hanya butuh dua variabel, tanpa map.`,
          en: `A different vote cancels one vote of the candidate. When count is 0, the next vote becomes the new candidate. That is why ${b} is the candidate for a while. ${c} occurs 4 out of 7 times, more than half, so it is left at the end. This needs only two variables and no map.`,
        },
        task: {
          type: "trace",
          code: `void main() {
    int[] votes = {${a}, ${a}, ${c}, ${c}, ${b}, ${c}, ${c}};
    int candidate = 0;
    int count = 0;
    for (int vote : votes) {
        if (count == 0) candidate = vote;
        if (vote == candidate) count++;
        else count--;
        IO.println(candidate + " " + count);
    }
}`,
          checkpoints: [
            { line: 9, visit: 3, variables: ["candidate", "count"] },
            { line: 9, visit: 5, variables: ["candidate", "count"] },
            { line: 9, visit: 7, variables: ["candidate", "count"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-mixed-problems-1-three-flips",
    prompt: predict,
    ...varying(
      [3, 1, 2],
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
            code: `int[] a = {${v.join(", ")}};

void flip(int from, int to) {
    while (from < to) {
        int temp = a[from];
        a[from] = a[to];
        a[to] = temp;
        from++;
        to--;
    }
    IO.println(Arrays.toString(a));
}

void main() {
    flip(0, a.length - 1);
    flip(0, ${k} - 1);
    flip(${k}, a.length - 1);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-mixed-problems-1-shift-key",
    prompt: {
      id: 'Dua kata sekelompok kalau yang satu bisa dibuat dari yang lain dengan menggeser semua huruf sejauh langkah yang sama, dan sesudah z kembali ke a. Contohnya "abd", "bce", dan "zac" sekelompok. Kata-kata dikelompokkan dengan `HashMap`. Key mana yang selalu benar?',
      en: 'Two words are in the same group when one can be made from the other by shifting every letter by the same number of steps, and after z comes a. For example "abd", "bce" and "zac" are one group. The words are grouped with a `HashMap`. Which key is always correct?',
    },
    choices: [
      {
        prompt: { id: "Key", en: "Key" },
        options: [
          { id: "Selisih kode tiap huruf dengan huruf sebelumnya, masing-masing % 26", en: "The difference between the code of each letter and the one before, each % 26" },
          { id: "Huruf-huruf kata itu, diurutkan", en: "The letters of the word, sorted" },
          { id: "Selisih itu, masing-masing diubah menjadi (selisih + 26) % 26", en: "Those differences, each turned into (difference + 26) % 26" },
          { id: "Selisih kode tiap huruf dengan huruf sebelumnya, apa adanya", en: "The difference between the code of each letter and the one before, unchanged" },
        ],
      },
    ],
    explanation: {
      id: 'Menggeser tidak mengubah jarak antar huruf, asalkan jarak dihitung melingkar. Pada "abd" selisihnya 1 dan 2. Pada "zac" selisih apa adanya -25 dan 2. % 26 tidak menolong, karena -25 % 26 tetap -25. Baru (-25 + 26) % 26 = 1. Di Java, hasil % mengikuti tanda angka yang dibagi. Huruf yang diurutkan mengelompokkan anagram, bukan geseran.',
      en: 'Shifting does not change the distance between letters, as long as the distance wraps around. "abd" has the differences 1 and 2. "zac" has the plain differences -25 and 2. % 26 does not help, because -25 % 26 is still -25. Only (-25 + 26) % 26 = 1 does. In Java, the result of % takes the sign of the number being divided. Sorted letters group anagrams, not shifts.',
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "java-mixed-problems-1-word-pattern",
    prompt: {
      id: "Tulis matchesPattern(pattern, words). Hasilnya true jika setiap huruf di pattern bisa diganti satu kata sehingga menghasilkan words sesuai urutan. Huruf yang sama selalu menjadi kata yang sama, dan huruf yang berbeda menjadi kata yang berbeda. Jika panjang pattern tidak sama dengan banyak words, hasilnya false. Pattern kosong dengan words kosong menghasilkan true.",
      en: "Write matchesPattern(pattern, words). It returns true when every letter of pattern can be replaced by one word so that the result is words, in order. The same letter always becomes the same word, and different letters become different words. When the length of pattern differs from the number of words, the result is false. An empty pattern with no words gives true.",
    },
    starter: `boolean matchesPattern(String pattern, String[] words) {
    return pattern.length() == words.length;
}`,
    solution: `boolean matchesPattern(String pattern, String[] words) {
    if (pattern.length() != words.length) return false;
    Map<Character, String> wordOf = new HashMap<>();
    Set<String> used = new HashSet<>();
    for (int i = 0; i < words.length; i++) {
        String known = wordOf.get(pattern.charAt(i));
        if (known == null) {
            if (!used.add(words[i])) return false;
            wordOf.put(pattern.charAt(i), words[i]);
        } else if (!known.equals(words[i])) {
            return false;
        }
    }
    return true;
}`,
    explanation: {
      id: "Aturannya berlaku dua arah. `HashMap` dari huruf ke kata menjaga huruf yang sama, dan set berisi kata yang sudah dipakai mencegah dua huruf berbagi satu kata. Hanya memeriksa satu arah akan menerima abba untuk empat kata yang semuanya dog.",
      en: "The rule works in both directions. A `HashMap` from letter to word keeps equal letters consistent, and a set of used words stops two letters from sharing a word. Checking one direction only would accept abba for four words that are all dog.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'matchesPattern("abba", new String[]{"ox", "bee", "bee", "ox"})', expected: "true" },
        { call: 'matchesPattern("abba", new String[]{"ox", "bee", "bee", "ant"})', expected: "false" },
        { call: 'matchesPattern("abba", new String[]{"ox", "ox", "ox", "ox"})', expected: "false", hidden: true },
        { call: 'matchesPattern("", new String[]{})', expected: "true", hidden: true },
        { call: 'matchesPattern("ab", new String[]{"ox"})', expected: "false", hidden: true },
        { call: 'matchesPattern("aaa", new String[]{"go", "go", "up"})', expected: "false", hidden: true },
        { call: 'matchesPattern("xyz", new String[]{"red", "tan", "sky"})', expected: "true", hidden: true },
        { call: 'matchesPattern("abab", new String[]{"red", "tan", "tan", "red"})', expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-mixed-problems-1-own-seat",
    prompt: {
      id: "Program ini merapikan angka 1 sampai 5. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This program tidies the numbers 1 to 5. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [3, 1, 1],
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
            code: `void main() {
    int[] nums = {${nums.join(", ")}};
    int i = 0;
    while (i < nums.length) {
        int home = nums[i] - 1;
        if (home != i) {
            int temp = nums[i];
            nums[i] = nums[home];
            nums[home] = temp;
        } else {
            i++;
        }
    }
}`,
            checkpoints: [
              { line: 9, visit: 1, variables: ["home", "nums"] },
              { line: 9, visit: 2, variables: ["home", "nums"] },
              { line: 9, visit: 3, variables: ["home", "nums"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-mixed-problems-1-shifts-bug",
    prompt: {
      id: "Setiap elemen shifts adalah [mulai, selesai] dengan mulai <= selesai. mergeShifts(shifts) harus menggabungkan rentang yang tumpang tindih atau bersentuhan, lalu mengembalikannya urut menurut waktu mulai. Array kosong menghasilkan array kosong. Kode ini salah untuk sebagian input. Perbaiki.",
      en: "Every element of shifts is [start, end] with start <= end. mergeShifts(shifts) must join ranges that overlap or touch and return them ordered by start time. An empty array gives an empty array. This code is wrong for some inputs. Fix it.",
    },
    starter: `int[][] mergeShifts(int[][] shifts) {
    int[][] sorted = shifts.clone();
    Arrays.sort(sorted, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> result = new ArrayList<>();
    for (int[] shift : sorted) {
        if (!result.isEmpty() && shift[0] <= result.getLast()[1]) {
            result.getLast()[1] = shift[1];
        } else {
            result.add(new int[]{shift[0], shift[1]});
        }
    }
    return result.toArray(new int[0][]);
}`,
    solution: `int[][] mergeShifts(int[][] shifts) {
    int[][] sorted = shifts.clone();
    Arrays.sort(sorted, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> result = new ArrayList<>();
    for (int[] shift : sorted) {
        if (!result.isEmpty() && shift[0] <= result.getLast()[1]) {
            result.getLast()[1] = Math.max(result.getLast()[1], shift[1]);
        } else {
            result.add(new int[]{shift[0], shift[1]});
        }
    }
    return result.toArray(new int[0][]);
}`,
    explanation: {
      id: "Setelah diurutkan menurut waktu mulai, sebuah rentang hanya bisa bergabung dengan hasil terakhir. Tetapi rentang baru bisa berada sepenuhnya di dalamnya, sehingga akhirnya tidak boleh dipendekkan. Pakai yang lebih besar dari kedua waktu selesai.",
      en: "After sorting by start time, a range can only join the last result. But the new range may lie completely inside it, so the end must never get shorter. Take the larger of the two end times.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mergeShifts(new int[][]{{1, 3}, {2, 6}, {8, 9}})", expected: "new int[][]{{1, 6}, {8, 9}}" },
        { call: "mergeShifts(new int[][]{{1, 10}, {2, 3}})", expected: "new int[][]{{1, 10}}" },
        { call: "mergeShifts(new int[][]{{4, 5}, {1, 4}})", expected: "new int[][]{{1, 5}}", hidden: true },
        { call: "mergeShifts(new int[][]{})", expected: "new int[][]{}", hidden: true },
        { call: "mergeShifts(new int[][]{{5, 6}, {1, 9}, {2, 3}, {7, 8}})", expected: "new int[][]{{1, 9}}", hidden: true },
        { call: "mergeShifts(new int[][]{{3, 4}, {1, 2}})", expected: "new int[][]{{1, 2}, {3, 4}}", hidden: true },
      ],
    },
  },
];

export const mixedProblems1: LevelContent = {
  lesson: {
    level: "mixed-problems-1",
    sections: [
      {
        title: { id: "Tanpa label", en: "No labels" },
        body: {
          id: "Saat berlatih satu topik, kamu sudah tahu cara menjawabnya sebelum membaca soal. Ujian sebenarnya seperti memasak dengan isi kulkas yang acak: kamu harus memutuskan sendiri alat dan caranya.\n\nLevel ini mencampur soal array, string, set, dan map. Nama polanya tidak disebut. Kamu yang menemukannya dari petunjuk, lalu menulis atau menelusuri kodenya.",
          en: "When you practice one topic, you know how to answer before you read the problem. The real test is like cooking with whatever is in the fridge: you decide the tools and the method yourself.\n\nThis level mixes array, string, set and map problems. The pattern is not named. You find it from the clues, then write or trace the code.",
        },
      },
      {
        title: { id: "Empat langkah", en: "Four steps" },
        body: {
          id: "Pertama, ulangi soalnya dengan kalimatmu sendiri. Sebutkan input, output, dan kasus tepi: kosong, satu elemen, duplikat, dan angka negatif.\n\nKedua, selesaikan contoh kecil dengan tangan. Perhatikan informasi apa yang kamu ingat saat bergerak dari elemen ke elemen. Itu sering menjadi variabel atau isi map.\n\nKetiga, tulis cara paling polos beserta biayanya. Lalu cari kerja yang diulang. Kalau kamu berkali-kali mencari di array, `HashSet` atau `HashMap` bisa membantu.\n\nKeempat, telusuri kodemu dengan contoh dan kasus tepi sebelum menganggapnya selesai.",
          en: "First, restate the problem in your own words. Name the input, the output and the edge cases: empty, one element, duplicates and negative numbers.\n\nSecond, solve a small example by hand. Notice what you remember as you move from element to element. That often becomes a variable or the contents of a map.\n\nThird, write down the plainest method and its cost. Then look for repeated work. When you search an array again and again, a `HashSet` or a `HashMap` can help.\n\nFourth, trace your code with the examples and edge cases before calling it done.",
        },
      },
      {
        title: { id: "Telusuri satu contoh", en: "Trace one example" },
        body: {
          id: "Soalnya: cari nilai yang muncul di kedua daftar, masing-masing ditulis sekali. Cara polos memeriksa setiap pasangan, sekitar n x m langkah.\n\nKerja yang diulang adalah mencari di `b`. Baris 4 dan 5 memindahkan `b` ke set bernama `wanted`. Di baris 6 sampai 8, setiap nilai dari `a` diperiksa sekali. `wanted.remove(x)` mengembalikan `true` jika x ada dan sekaligus menghapusnya, sehingga x tidak tercetak dua kali.\n\nProgram mencetak 4, lalu 9. Waktunya O(n + m) rata-rata, dengan memori O(m).",
          en: "The problem: find the values that appear in both lists, each written once. The plain way checks every pair, about n x m steps.\n\nThe repeated work is searching `b`. Lines 4 and 5 move `b` into a set called `wanted`. In lines 6 to 8, each value of `a` is checked once. `wanted.remove(x)` returns `true` when x is there and removes it at the same time, so x is not printed twice.\n\nThe program prints 4, then 9. The time is O(n + m) on average, with O(m) memory.",
        },
        code: `void main() {
    int[] a = {4, 9, 4, 6};
    int[] b = {9, 4, 9};
    Set<Integer> wanted = new HashSet<>();
    for (int y : b) wanted.add(y);
    for (int x : a) {
        if (wanted.remove(x)) IO.println(x);
    }
}`,
      },
      {
        title: { id: "Kalau macet", en: "When you are stuck" },
        body: {
          id: "Coba tanyakan: apakah mengurutkan data membuat soalnya lebih mudah? Apakah aku butuh jumlah kemunculan, bukan hanya ada atau tidak? Apakah jawabannya bagian yang berurutan? Bisakah hasil sebelumnya dipakai untuk menghitung hasil berikutnya?\n\nPerhatikan juga apa yang boleh diubah. `Arrays.sort(data)` mengubah array asli dan tidak mengembalikan apa pun. Kalau urutan asli masih dibutuhkan, urutkan `data.clone()`.",
          en: "Ask yourself: does sorting the data make the problem easier? Do I need how often something occurs, not just whether it does? Is the answer a consecutive part? Can an earlier result be used to compute the next one?\n\nAlso watch what you are allowed to change. `Arrays.sort(data)` changes the original array and returns nothing. When you still need the first order, sort `data.clone()`.",
        },
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Sebelum mengirim jawaban, baca lagi soalnya sekali. Apakah outputnya nilai, index, jumlah, atau panjang? Apakah urutan hasil penting? Apa yang dikembalikan saat tidak ada jawaban? Coba array kosong, satu elemen, dan semua elemen sama. Kalau soal memberi batas waktu, hitung kasar langkah solusimu untuk input terbesar. Satu loop di dalam loop lain sering terlalu lambat untuk ribuan elemen.",
          en: "Before you submit, read the problem once more. Is the output a value, an index, a count or a length? Does the order of the result matter? What is returned when there is no answer? Try an empty array, one element and all elements equal. When the problem limits time, roughly count the steps of your solution for the largest input. A loop inside another loop is often too slow for thousands of elements.",
        },
      },
    ],
  },
  questions,
};

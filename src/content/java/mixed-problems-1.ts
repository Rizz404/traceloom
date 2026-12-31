import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "mixed-problems-1" };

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

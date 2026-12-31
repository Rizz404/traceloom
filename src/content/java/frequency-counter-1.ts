import type { LevelContent } from "../types";

const base = { version: 1, level: "frequency-counter-1" };

export const frequencyCounter1: LevelContent = {
  lesson: {
    level: "frequency-counter-1",
    sections: [
      {
        title: { id: "Menghitung dengan turus", en: "Counting with tally marks" },
        body: {
          id: "Saat menghitung suara ketua kelas, kamu tidak membaca ulang semua kertas untuk tiap calon. Kamu membaca setiap kertas sekali, lalu menambah satu turus di samping nama yang tertulis.\n\nFrequency counter bekerja sama persis. Kamu memakai `HashMap`: key-nya item yang dihitung, value-nya banyak kemunculan. Setiap elemen dibaca sekali. `toCharArray()` memberi huruf-huruf sebuah `String` sebagai array `char`.\n\nBaris pentingnya adalah `counts.put(ch, counts.getOrDefault(ch, 0) + 1)`. Jika `ch` belum ada, `getOrDefault` memberi 0.\n\nPada program di bawah, huruf a, p, p, l, dan e dibaca berurutan. Huruf p muncul dua kali, sehingga baris 6 mencetak 2. Baris 7 mencetak 4 karena hanya ada empat huruf yang berbeda, walaupun kata itu punya lima huruf.",
          en: "When you count votes for a class president, you do not reread every paper for each candidate. You read each paper once and add one tally mark next to the name on it.\n\nA frequency counter works the same way. You use a `HashMap`: the key is the item being counted and the value is how often it appears. Every element is read once. `toCharArray()` gives the letters of a `String` as a `char` array.\n\nThe key line is `counts.put(ch, counts.getOrDefault(ch, 0) + 1)`. If `ch` is not there yet, `getOrDefault` gives 0.\n\nIn the program below, the letters a, p, p, l and e are read in order. The letter p appears twice, so line 6 prints 2. Line 7 prints 4 because there are only four distinct letters, although the word has five.",
        },
        code: `void main() {
    Map<Character, Integer> counts = new HashMap<>();
    for (char ch : "apple".toCharArray()) {
        counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    }
    IO.println(counts.get('p'));
    IO.println(counts.size());
}`,
      },
      {
        title: { id: "Membandingkan dua frekuensi", en: "Comparing two frequencies" },
        body: {
          id: "Untuk memastikan dua kata memakai huruf yang sama sama banyak, hitung kata pertama, lalu kurangi hitungannya saat membaca kata kedua. Ibarat meminjam huruf dari stok.\n\nKalau stok sebuah huruf sudah 0 tetapi masih diminta, kedua kata tidak cocok. Kalau panjang keduanya sama dan stok tidak pernah kurang, semua hitungan pasti habis pas.\n\nJejaki programnya untuk `tab` dan `bat`. Stok awal t, a, b masing-masing 1. Loop kedua mengambil b, a, lalu t. Tidak ada yang kurang, jadi baris terakhir mencetak `true`.",
          en: "To check that two words use the same letters the same number of times, count the first word, then lower the counts while reading the second. It is like borrowing letters from a stock.\n\nIf a letter's stock is 0 and it is still requested, the words do not match. If both have the same length and the stock never runs short, every count ends exactly at zero.\n\nTrace the program for `tab` and `bat`. The stock starts with t, a and b at 1 each. The second loop takes b, then a, then t. Nothing runs short, so the last line prints `true`.",
        },
        code: `void main() {
    Map<Character, Integer> stock = new HashMap<>();
    for (char ch : "tab".toCharArray()) {
        stock.put(ch, stock.getOrDefault(ch, 0) + 1);
    }
    boolean ok = true;
    for (char ch : "bat".toCharArray()) {
        int left = stock.getOrDefault(ch, 0);
        if (left == 0) {
            ok = false;
        } else {
            stock.put(ch, left - 1);
        }
    }
    IO.println(ok);
}`,
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Memakai `HashSet` saja tidak cukup. `HashSet` tahu huruf apa yang ada, tetapi tidak tahu jumlahnya. `aab` dan `abb` punya isi set yang sama.\n\nMenulis `counts.get(ch) + 1` untuk key yang belum ada membuat `NullPointerException`, karena `get` memberi `null`. Lupa memeriksa panjang membuat `ab` dianggap cocok dengan `a`.\n\nMenghitung dengan dua loop bersarang juga benar, tetapi untuk n elemen bisa butuh sekitar n² perbandingan. Dengan `HashMap`, satu putaran cukup, rata-rata O(n). Harganya adalah memori tambahan untuk menyimpan hitungan.",
          en: "A `HashSet` alone is not enough. A `HashSet` knows which letters exist but not how many. `aab` and `abb` give a set with the same content.\n\nWriting `counts.get(ch) + 1` for a missing key raises `NullPointerException`, because `get` gives `null`. Forgetting the length check lets `ab` match `a`.\n\nCounting with two nested loops is also correct, but for n elements it can take about n² comparisons. With a `HashMap`, one pass is enough, O(n) on average. The price is extra memory for the counts.",
        },
      },
      {
        title: { id: "Ringkasan, merge, dan int[26]", en: "Summary, merge and int[26]" },
        body: {
          id: "Tanyakan dulu: apakah jumlah kemunculan penting? Jika ya, pakai `HashMap`, bukan `HashSet`.\n\nSetelah paham cara manualnya, kamu bisa menulis `counts.merge(ch, 1, Integer::sum)`. Artinya: simpan 1 jika `ch` belum ada, kalau sudah ada tambahkan 1.\n\nKalau hurufnya pasti hanya `a` sampai `z`, array `new int[26]` sudah cukup. Index-nya `ch - 'a'`: `a` menjadi 0 dan `p` menjadi 15.",
          en: "Ask first: does the number of appearances matter? If so, use a `HashMap`, not a `HashSet`.\n\nOnce you understand the manual way, you can write `counts.merge(ch, 1, Integer::sum)`. It means: store 1 if `ch` is missing, otherwise add 1.\n\nIf the letters are surely only `a` to `z`, an array `new int[26]` is enough. The index is `ch - 'a'`: `a` becomes 0 and `p` becomes 15.",
        },
        code: `void main() {
    int[] counts = new int[26];
    for (char ch : "apple".toCharArray()) {
        counts[ch - 'a']++;
    }
    IO.println(counts['p' - 'a']);
    IO.println(counts['z' - 'a']);
}`,
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-frequency-counter-1-build",
      prompt: {
        id: "Tulis semua output program, satu baris per `IO.println()`.",
        en: "Write everything the program prints, one line per `IO.println()`.",
      },
      explanation: {
        id: "`HashMap` menyimpan satu hitungan per huruf yang berbeda: c = 2, o = 3, n = 1. Huruf z tidak pernah dimasukkan, jadi `get` memberi `null`, bukan 0. `size()` menghitung banyaknya key, bukan panjang string.",
        en: "The `HashMap` keeps one count per distinct letter: c = 2, o = 3, n = 1. The letter z was never stored, so `get` gives `null`, not 0. `size()` counts the keys, not the length of the string.",
      },
      task: {
        type: "output",
        code: `void main() {
    Map<Character, Integer> counts = new HashMap<>();
    for (char ch : "cocoon".toCharArray()) {
        counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    }
    IO.println(counts.get('o'));
    IO.println(counts.get('z'));
    IO.println(counts.size());
}`,
      },
    },
    {
      ...base,
      id: "java-frequency-counter-1-set-trap",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `boolean sameLetters(String a, String b) {
    Set<Character> seen = new HashSet<>();
    for (char ch : a.toCharArray()) {
        seen.add(ch);
    }
    for (char ch : b.toCharArray()) {
        if (!seen.contains(ch)) {
            return false;
        }
    }
    return a.length() == b.length();
}

void main() {
    IO.println(sameLetters("xxy", "xyy"));
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "`true`", en: "`true`" },
            { id: "`false`", en: "`false`" },
            { id: "`null`", en: "`null`" },
          ],
        },
      ],
      explanation: {
        id: "`HashSet` hanya tahu huruf apa yang ada, bukan berapa kali. Semua huruf di \"xyy\" ada di \"xxy\" dan panjangnya sama, jadi hasilnya `true` walaupun frekuensinya berbeda. Perbandingan frekuensi butuh hitungan.",
        en: "A `HashSet` only knows which letters exist, not how many times. Every letter of \"xyy\" appears in \"xxy\" and the lengths match, so the result is `true` although the frequencies differ. Comparing frequencies needs counts.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-frequency-counter-1-anagram",
      prompt: {
        id: "`isAnagram(String a, String b)` harus mengembalikan `true` jika `b` berisi karakter yang persis sama dengan `a`, masing-masing sama banyaknya, dalam urutan apa pun. Huruf besar berbeda dari huruf kecil. Kedua string boleh kosong.",
        en: "`isAnagram(String a, String b)` must return `true` when `b` holds exactly the same characters as `a`, each the same number of times, in any order. Uppercase differs from lowercase. Both strings may be empty.",
      },
      starter: `boolean isAnagram(String a, String b) {
    return a.length() == b.length();
}`,
      solution: `boolean isAnagram(String a, String b) {
    if (a.length() != b.length()) {
        return false;
    }
    Map<Character, Integer> counts = new HashMap<>();
    for (char ch : a.toCharArray()) {
        counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    }
    for (char ch : b.toCharArray()) {
        int left = counts.getOrDefault(ch, 0);
        if (left == 0) {
            return false;
        }
        counts.put(ch, left - 1);
    }
    return true;
}`,
      explanation: {
        id: "Hitung karakter `a`, lalu kurangi satu untuk setiap karakter `b`. Jika ada karakter yang jatahnya sudah habis, jawabannya `false`. Memeriksa panjang saja atau keberadaan huruf saja tidak cukup. `int[26]` tidak cukup di sini, karena karakternya tidak dibatasi.",
        en: "Count the characters of `a`, then take one away for each character of `b`. If a character has none left, the answer is `false`. Checking only the length or only which letters exist is not enough. An `int[26]` is not enough here, because the characters are not limited.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'isAnagram("listen", "silent")', expected: "true" },
          { call: 'isAnagram("abc", "abd")', expected: "false" },
          { call: 'isAnagram("", "")', expected: "true", hidden: true },
          { call: 'isAnagram("aab", "abb")', expected: "false", hidden: true },
          { call: 'isAnagram("Ab", "ab")', expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-frequency-counter-1-spend",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Stok awal x = 2 dan y = 1. Setiap huruf yang terpakai mengurangi stoknya. Huruf x ketiga menemukan sisa 0, sehingga `ok` menjadi `false` dan `used` tetap 3.",
        en: "The stock starts at x = 2 and y = 1. Each used letter lowers its stock. The third x finds 0 left, so `ok` becomes `false` and `used` stays 3.",
      },
      task: {
        type: "trace",
        code: `void main() {
    Map<Character, Integer> stock = new HashMap<>();
    stock.put('x', 2);
    stock.put('y', 1);
    int used = 0;
    boolean ok = true;
    for (char ch : "xyxx".toCharArray()) {
        int left = stock.getOrDefault(ch, 0);
        if (left == 0) {
            ok = false;
            break;
        }
        stock.put(ch, left - 1);
        used++;
    }
    IO.println(ok + " " + used);
}`,
        checkpoints: [
          { line: 14, visit: 1, variables: ["ch", "left", "used"] },
          { line: 14, visit: 3, variables: ["ch", "left", "used"] },
          { line: 16, visit: 1, variables: ["ok", "used"] },
        ],
      },
    },
    {
      ...base,
      id: "java-frequency-counter-1-slow-count",
      prompt: {
        id: "Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `IO.println()` calls when `work(n)` is called once. How many are there for n = 8, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Untuk setiap `i`, loop dalam menyisir semua n posisi, jadi ada n x n = n² output. Menghitung frekuensi dengan cara ini tumbuh kuadratik. Satu putaran dengan `HashMap` cukup n langkah.",
        en: "For every `i` the inner loop scans all n positions, so there are n x n = n² lines of output. Counting frequencies this way grows quadratically. One pass with a `HashMap` needs only n steps.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    for (int i = 0; i < n; i++) {
        int count = 0;
        for (int j = 0; j < n; j++) {
            IO.println("compare " + i + " " + j);
            if (i % 3 == j % 3) {
                count++;
            }
        }
    }
}`,
        call: "work(n)",
        n: 8,
        formula: "n^2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-frequency-counter-1-first-unique",
      prompt: {
        id: "`firstUnique(String text)` harus mengembalikan index karakter pertama yang muncul tepat satu kali di `text`, atau -1 jika tidak ada. `text` boleh kosong.",
        en: "`firstUnique(String text)` must return the index of the first character that appears exactly once in `text`, or -1 when there is none. `text` may be empty.",
      },
      starter: `int firstUnique(String text) {
    return 0;
}`,
      solution: `int firstUnique(String text) {
    Map<Character, Integer> counts = new HashMap<>();
    for (char ch : text.toCharArray()) {
        counts.merge(ch, 1, Integer::sum);
    }
    for (int i = 0; i < text.length(); i++) {
        if (counts.get(text.charAt(i)) == 1) {
            return i;
        }
    }
    return -1;
}`,
      explanation: {
        id: "Putaran pertama menghitung semua karakter. Putaran kedua berjalan sesuai urutan `text` dan mengembalikan index pertama yang hitungannya 1. Hitungan harus lengkap dulu, karena sebuah karakter bisa muncul lagi belakangan.",
        en: "The first pass counts every character. The second pass goes in `text` order and returns the first index whose count is 1. The counts must be complete first, because a character can show up again later.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'firstUnique("swiss")', expected: "1" },
          { call: 'firstUnique("level")', expected: "2" },
          { call: 'firstUnique("")', expected: "-1", hidden: true },
          { call: 'firstUnique("aabb")', expected: "-1", hidden: true },
          { call: 'firstUnique("z")', expected: "0", hidden: true },
        ],
      },
    },
  ],
};
